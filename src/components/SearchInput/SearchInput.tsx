import type { InputHTMLAttributes } from 'react';
import { Input } from '../Input';
export function SearchInput(props: Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>) { return <Input type="search" leadingIcon={<span aria-hidden="true">⌕</span>} placeholder="Search…" aria-label="Search" {...props} />; }
