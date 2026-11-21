/**
 * Centers an empty state's title and optional explanation below a decorative icon.
 * @param {{ icon: import("react").ReactNode, title: string, body?: string }} props
 */
export function CardEmpty({ icon, title, body }) {
  return (
    <div className="flex flex-col items-center justify-center px-8 py-24 text-center">
      <span
        aria-hidden="true"
        className="mb-12 inline-flex size-36 items-center justify-center rounded-[var(--r-md)] bg-[var(--bg-field-cool)] text-[var(--text-label-cool)]"
      >
        {icon}
      </span>
      <p className="text-[14px] font-medium text-[var(--text-title-neutral)] m-0">{title}</p>
      {body && (
        <p className="text-body-xs leading-[1.45] font-medium text-[var(--text-label-neutral)] m-0 mt-4 max-w-[260px]">
          {body}
        </p>
      )}
    </div>
  );
}
