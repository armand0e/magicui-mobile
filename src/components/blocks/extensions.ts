import type { BlockType } from '@next-wp/content-schema'
import type { ComponentType } from 'react'
import type { BlockComponentProps } from './registry'

// External block registry
// Developers can augment this map to register additional block types
// (e.g., from shadcn/ui, magicui, aceternity, radix, tweakcn, etc.)
// Example:
// export const externalBlockMap: Partial<Record<BlockType, ComponentType<BlockComponentProps>>> = {
//   'custom-block': dynamic(() => import('./CustomBlock'), { ssr: true }) as any,
// }

export const externalBlockMap: Partial<Record<BlockType, ComponentType<BlockComponentProps>>> = {}
