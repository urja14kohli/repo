// Renders a string, turning "TODO: ..." into a visible placeholder.
export const isTodo = (s?: string) => !!s && s.startsWith('TODO:')

export default function Text({ children }: { children: string }) {
  if (isTodo(children)) return <span className="todo">{children}</span>
  return <>{children}</>
}
