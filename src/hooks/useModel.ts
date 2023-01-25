import { useCallback, useEffect, useRef, useState } from 'react'
import type { ModelInfo } from '../models'
import type { WorkerRequest, WorkerResponse } from '../worker'

export type Status = 'idle' | 'loading' | 'ready' | 'generating' | 'done' | 'error'

