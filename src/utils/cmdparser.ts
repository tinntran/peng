type QualifiedType = string | number | boolean | null

export interface Requisite {
  positionals?: number
  optionals?: Record<string, 'string' | 'number' | 'boolean'>
}

export interface CmdTokens {
  positionals: QualifiedType[]
  optionals: Record<string, QualifiedType>
}

export function parseCmd<T extends CmdTokens = CmdTokens>(cmd: string, req: Requisite): T {
  const result = {
    positionals: [] as string[],
    optionals: {}
  } as T

  let raw = cmd.match(/-?[\w-]+/g) as string[]
  
  if (!raw)
    return result

  let slice = 0

  if (req.positionals) for (let i = 0; i < req.positionals; i++) {
    if (raw.at(i)?.at(0) === '-') {
      break
    }

    result.positionals[i] = raw[i]
    slice++
  }
  
  raw = raw.slice(slice)

  if (req.optionals) for (let i = 0; i < raw.length; i++) {
    if (raw.at(i)?.at(0) !== '-')
      continue

    const key = raw[i].slice(1)
    const val = raw.at(i + 1)

    switch (req.optionals[key]) {
      case 'string':
        result.optionals[key] = val ? val : null
        break;

      case 'number':
        result.optionals[key] = Number(val)
        break;

      case 'boolean':
        if (val === 'true' || val === undefined || val.at(0) === '-')
          result.optionals[key] = true
        else
          result.optionals[key] = false
        break;

      default:
        break;
    }
  }

  return result
}
