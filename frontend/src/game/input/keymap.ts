export type Key =
  | 'ArrowUp'
  | 'ArrowDown'
  | 'ArrowLeft'
  | 'ArrowRight'
  | 'KeyW'
  | 'KeyA'
  | 'KeyS'
  | 'KeyD'
  | 'KeyZ'
  | 'KeyQ'
  | 'KeyR'
  | 'Escape'

export function isDrivingKey(code: string): code is Key {
  return (
    code === 'ArrowUp' ||
    code === 'ArrowDown' ||
    code === 'ArrowLeft' ||
    code === 'ArrowRight' ||
    code === 'KeyW' ||
    code === 'KeyA' ||
    code === 'KeyS' ||
    code === 'KeyD' ||
    code === 'KeyZ' ||
    code === 'KeyQ' ||
    code === 'KeyR' ||
    code === 'Escape'
  )
}

