import * as vscode from 'vscode';
import { TEMPLATES } from './markdown/presentation/templates';
import { SLIDE_SNIPPETS } from './markdown/presentation/snippets';
import { Holder } from './markdown/holder';
import { getMarkdownWebviewHandler } from './markdown/blockScroll';
import { openPresentationPreview } from './markdown/presentationPreview';

const DEFAULT_THEME = 'nordic';

function slugify(value: string): string {
    return String(value || 'presentation')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 60) || 'presentation';
}

async function activeWebviewHandler(): Promise<ReturnType<typeof getMarkdownWebviewHandler>> {
    const document = Holder.activeDocument;
    if (!document) {
        return undefined;
    }
    return getMarkdownWebviewHandler(document.uri);
}

function splitFrontMatter(text: string): { frontMatter: string; body: string } {
    const match = text.match(/^---\r?\n[\s\S]*?\r?\n---\s*/);
    if (!match) {
        return { frontMatter: '', body: text };
    }
    return { frontMatter: match[0], body: text.slice(match[0].length) };
}

function buildInsertion(documentText: string, body: string, themeId?: string): string {
    const { frontMatter, body: documentBody } = splitFrontMatter(documentText);
    const content = body.trim();
    if (!documentBody.trim()) {
        const head = frontMatter || `---\nmarp: true\ntheme: ${themeId || DEFAULT_THEME}\n---\n`;
        return `${head.replace(/\s*$/, '\n')}\n${content}\n`;
    }
    return `\n\n---\n\n${content}\n`;
}

export function registerPresentationCommands(context: vscode.ExtensionContext): void {
    context.subscriptions.push(
        vscode.commands.registerCommand('office.markdown.previewPresentation', () => {
            openPresentationPreview(context);
        }),

        vscode.commands.registerCommand('office.markdown.newPresentation', async () => {
            const templates = Array.isArray(TEMPLATES) ? TEMPLATES : [];
            if (templates.length === 0) {
                vscode.window.showInformationMessage('No presentation templates are available.');
                return;
            }
            const items: Array<vscode.QuickPickItem & { template: { title: string; markdown: string } }> = templates.map(
                (template: { title: string; field: string; summary?: string; themeId?: string; markdown: string }) => ({
                    label: template.title,
                    description: template.field,
                    detail: template.summary ? `${template.summary} · theme: ${template.themeId}` : undefined,
                    template,
                }),
            );
            const picked = await vscode.window.showQuickPick(items, {
                title: 'New presentation',
                placeHolder: 'Choose a starter deck',
                matchOnDescription: true,
                matchOnDetail: true,
            });
            if (!picked) {
                return;
            }

            const folder = vscode.workspace.workspaceFolders?.[0]?.uri;
            const defaultUri = folder
                ? vscode.Uri.joinPath(folder, `${slugify(picked.template.title)}.md`)
                : vscode.Uri.file(`${slugify(picked.template.title)}.md`);
            const target = await vscode.window.showSaveDialog({
                title: 'Create presentation',
                defaultUri,
                filters: { Markdown: ['md'] },
            });
            if (!target) {
                return;
            }
            await vscode.workspace.fs.writeFile(
                target,
                Buffer.from(picked.template.markdown, 'utf8'),
            );
            await vscode.commands.executeCommand('vscode.openWith', target, 'officetools.markdownEditor');
        }),

        vscode.commands.registerCommand('office.markdown.insertSlide', async () => {
            const handler = await activeWebviewHandler();
            if (!handler) {
                vscode.window.showInformationMessage(
                    'Open a Markdown file in the OfficeTools editor to insert a slide layout.',
                );
                return;
            }

            type Choice = vscode.QuickPickItem & {
                body?: string;
                fullMarkdown?: string;
                themeId?: string;
            };

            const layoutItems: Choice[] = SLIDE_SNIPPETS.map(
                (snippet: { id: string; category: string; title: string; description: string; preview: string; markdown: string; themeId?: string }) => ({
                    label: snippet.title,
                    description: snippet.category,
                    detail: snippet.preview,
                    body: snippet.markdown,
                    themeId: snippet.themeId,
                }),
            );

            const templateItems: Choice[] = (Array.isArray(TEMPLATES) ? TEMPLATES : []).map(
                (template: { title: string; field: string; summary?: string; themeId?: string; markdown: string }) => ({
                    label: template.title,
                    description: template.field,
                    detail: template.summary || `theme: ${template.themeId}`,
                    fullMarkdown: template.markdown,
                    themeId: template.themeId,
                }),
            );

            const items: Choice[] = [
                { kind: vscode.QuickPickItemKind.Separator, label: 'Slide layouts' },
                ...layoutItems,
                { kind: vscode.QuickPickItemKind.Separator, label: 'Presentation templates' },
                ...templateItems,
            ];

            const picked = await vscode.window.showQuickPick(items, {
                title: 'Insert into presentation',
                placeHolder: 'Slide layouts insert one slide · templates insert a full deck',
                matchOnDescription: true,
                matchOnDetail: true,
            });
            if (!picked) {
                return;
            }

            const document = Holder.activeDocument;
            if (!document) {
                return;
            }

            let markdown: string;
            if (picked.fullMarkdown) {
                const { body } = splitFrontMatter(picked.fullMarkdown);
                const documentBody = splitFrontMatter(document.getText()).body;
                markdown = documentBody.trim()
                    ? buildInsertion(document.getText(), body, picked.themeId)
                    : picked.fullMarkdown;
            } else {
                markdown = buildInsertion(document.getText(), picked.body || '', picked.themeId);
            }

            handler.emit('insertSlideSnippet', markdown);
        }),

        vscode.commands.registerCommand('office.markdown.exportPresentation', async () => {
            const handler = await activeWebviewHandler();
            if (!handler) {
                vscode.window.showInformationMessage(
                    'Open a Markdown file in the OfficeTools editor to export slides.',
                );
                return;
            }
            const picked = await vscode.window.showQuickPick(
                [
                    { label: 'PDF', description: 'One page per slide', type: 'pdf' },
                    { label: 'Standalone HTML', description: 'Self-contained web deck', type: 'html' },
                ],
                { title: 'Export presentation', placeHolder: 'Choose an export format' },
            );
            if (!picked) {
                return;
            }
            handler.emit('presentationExport', { type: picked.type });
        }),
    );
}
