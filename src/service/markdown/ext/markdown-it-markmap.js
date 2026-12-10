const markmapBlock = (code) => {
  const safe = code.replace(/<\/script>/gi, '<\\/script>')
  return `<div class="markmap"><script type="text/template">${safe}</script></div>`
}

const MarkmapPlugin = (md) => {
  const temp = md.renderer.rules.fence.bind(md.renderer.rules)
  md.renderer.rules.fence = (tokens, idx, options, env, slf) => {
    const token = tokens[idx]
    const info = (token.info || '').trim().split(/\s+/)[0]
    if (info === 'markmap') {
      return markmapBlock(token.content.trim())
    }
    return temp(tokens, idx, options, env, slf)
  }
}

export default MarkmapPlugin
