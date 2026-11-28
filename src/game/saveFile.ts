/**
 * Copia de la partida en un archivo: para no perder el progreso al cambiar de
 * celular, borrar datos del navegador o reinstalar la app.
 * Se guardan la partida y los ajustes (sonido, voz, controles, tutorial).
 * El modo profesor NO se copia: es propio de cada dispositivo.
 */
const SAVE_KEY = 'english-combat-save-v1'
const EXTRA_KEYS = ['english-combat-sound', 'english-combat-autovoice', 'english-combat-controls', 'english-combat-tutorial-explore']
const FORMAT = 'english-combat-partida'

type SaveFile = { format: typeof FORMAT; version: 1; exportedAt: string; data: Record<string, string> }

export function hasSaveToExport() {
  try {
    return !!localStorage.getItem(SAVE_KEY)
  } catch {
    return false
  }
}

function buildFile(): { blob: Blob; name: string } | null {
  try {
    const data: Record<string, string> = {}
    for (const k of [SAVE_KEY, ...EXTRA_KEYS]) {
      const v = localStorage.getItem(k)
      if (v !== null) data[k] = v
    }
    if (!data[SAVE_KEY]) return null
    let hero = 'partida'
    try {
      const n = (JSON.parse(data[SAVE_KEY]) as { hero?: { name?: string } }).hero?.name
      if (n) hero = n.replace(/[^\p{L}\p{N}_-]+/gu, '_').slice(0, 30) || 'partida'
    } catch {
      /* nombre por defecto */
    }
    const day = new Date().toISOString().slice(0, 10)
    const file: SaveFile = { format: FORMAT, version: 1, exportedAt: new Date().toISOString(), data }
    return { blob: new Blob([JSON.stringify(file)], { type: 'application/json' }), name: `english-combat-${hero}-${day}.json` }
  } catch {
    return null
  }
}

/** Descarga la copia. Devuelve false si no hay partida que copiar. */
export function exportSave(): boolean {
  const f = buildFile()
  if (!f) return false
  const url = URL.createObjectURL(f.blob)
  const a = document.createElement('a')
  a.href = url
  a.download = f.name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  return true
}

/** ¿El dispositivo permite enviar la copia (WhatsApp, Drive, correo...)? */
export function canShareSave() {
  try {
    const f = new File(['{}'], 'x.json', { type: 'application/json' })
    return typeof navigator !== 'undefined' && !!navigator.canShare && navigator.canShare({ files: [f] })
  } catch {
    return false
  }
}

export async function shareSave(): Promise<boolean> {
  const f = buildFile()
  if (!f) return false
  const file = new File([f.blob], f.name, { type: 'application/json' })
  try {
    await navigator.share({ files: [file], title: 'Partida de English Combat' })
    return true
  } catch {
    return false
  }
}

/**
 * Lee un archivo de copia y lo deja como partida actual.
 * Devuelve el nombre del personaje si salió bien; lanza un Error con mensaje en español si no.
 */
export async function importSave(file: File): Promise<string> {
  if (file.size > 5_000_000) throw new Error('El archivo es demasiado grande para ser una partida.')
  let parsed: SaveFile
  try {
    parsed = JSON.parse(await file.text()) as SaveFile
  } catch {
    throw new Error('Ese archivo no es una copia de English Combat.')
  }
  if (!parsed || parsed.format !== FORMAT || typeof parsed.data !== 'object' || !parsed.data) throw new Error('Ese archivo no es una copia de English Combat.')
  const raw = parsed.data[SAVE_KEY]
  if (typeof raw !== 'string') throw new Error('La copia no tiene ninguna partida.')
  let save: { version?: number; hero?: { name?: string }; defeated?: unknown; sceneId?: unknown }
  try {
    save = JSON.parse(raw)
  } catch {
    throw new Error('La partida de la copia está dañada.')
  }
  if (save.version !== 1 || !Array.isArray(save.defeated) || typeof save.sceneId !== 'string') throw new Error('La partida de la copia está dañada o es de otra versión.')
  try {
    // La partida actual queda como respaldo por si se importó por error
    const current = localStorage.getItem(SAVE_KEY)
    if (current) localStorage.setItem('english-combat-save-v1-before-import', current)
    for (const k of [SAVE_KEY, ...EXTRA_KEYS]) {
      const v = parsed.data[k]
      if (typeof v === 'string') localStorage.setItem(k, v)
    }
  } catch {
    throw new Error('No hay espacio en el navegador para cargar la partida.')
  }
  return save.hero?.name || 'tu personaje'
}
