export function Home({
  size = 24,
  ...props
}: React.SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="0.833"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <g>
        <path d="M3.234 6.15 L6.734 3.286 C7.47 2.683 8.53 2.683 9.266 3.286 L12.766 6.15 C13.231 6.53 13.5 7.098 13.5 7.698 L13.5 11.5 C13.5 12.605 12.605 13.5 11.5 13.5 L4.5 13.5 C3.395 13.5 2.5 12.605 2.5 11.5 L2.5 7.698 C2.5 7.098 2.769 6.53 3.234 6.15 Z" />
        <path d="M6.25 13.5 L6.25 11.2 C6.25 10.537 6.787 10 7.45 10 L8.55 10 C9.213 10 9.75 10.537 9.75 11.2 L9.75 13.5" />
      </g>
    </svg>
  );
}

export function Search({
  size = 24,
  ...props
}: React.SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.833"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <g>
        <circle cx="7" cy="7" r="4.75" />
        <line x1="10.375" y1="10.375" x2="13.75" y2="13.75" />
      </g>
    </svg>
  );
}

export function Menu({
  size = 24,
  ...props
}: React.SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.833"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <g>
        <line x1="3" y1="5" x2="13" y2="5" />
        <line x1="3" y1="11" x2="10.5" y2="11" />
      </g>
    </svg>
  );
}

export function X({
  size = 24,
  ...props
}: React.SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.833"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <g>
        <line x1="3.75" y1="3.75" x2="12.25" y2="12.25" />
        <line x1="12.25" y1="3.75" x2="3.75" y2="12.25" />
      </g>
    </svg>
  );
}

export function Trash({
  size = 24,
  ...props
}: React.SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.833"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <g>
        <path d="M3.5 4.25 L4.105 11.907 C4.187 12.948 5.055 13.75 6.098 13.75 L9.902 13.75 C10.945 13.75 11.813 12.948 11.895 11.907 L12.5 4.25" />
        <line x1="2.25" y1="4.25" x2="13.75" y2="4.25" />
        <path d="M6 4.25 L6 3.25 C6 2.698 6.448 2.25 7 2.25 L9 2.25 C9.552 2.25 10 2.698 10 3.25 L10 4.25" />
        <line x1="6.75" y1="7" x2="6.75" y2="11" />
        <line x1="9.25" y1="7" x2="9.25" y2="11" />
      </g>
    </svg>
  );
}

export function ImageUp({
  size = 24,
  ...props
}: React.SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.833"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <g>
        <path d="M14 7.5 L14 4.75 C14 3.645 13.105 2.75 12 2.75 L4 2.75 C2.895 2.75 2 3.645 2 4.75 L2 11.25 C2 12.355 2.895 13.25 4 13.25 L7.5 13.25" />
        <circle cx="10.25" cy="6" r="1.25" />
        <path d="M2.25 12.25 L5.25 9.25 L7.5 11.5" />
        <line x1="11.75" y1="13.75" x2="11.75" y2="9.75" />
        <path d="M9.75 11.75 L11.75 9.75 L13.75 11.75" />
      </g>
    </svg>
  );
}

export function PlusShape({
  size = 24,
  ...props
}: React.SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="0.833"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <g>
        <path d="M7 2.25 L9 2.25 C9.552 2.25 10 2.698 10 3.25 L10 5 C10 5.552 10.448 6 11 6 L12.75 6 C13.302 6 13.75 6.448 13.75 7 L13.75 9 C13.75 9.552 13.302 10 12.75 10 L11 10 C10.448 10 10 10.448 10 11 L10 12.75 C10 13.302 9.552 13.75 9 13.75 L7 13.75 C6.448 13.75 6 13.302 6 12.75 L6 11 C6 10.448 5.552 10 5 10 L3.25 10 C2.698 10 2.25 9.552 2.25 9 L2.25 7 C2.25 6.448 2.698 6 3.25 6 L5 6 C5.552 6 6 5.552 6 5 L6 3.25 C6 2.698 6.448 2.25 7 2.25 Z" />
      </g>
    </svg>
  );
}

export function Settings({
  size = 24,
  ...props
}: React.SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="0.833"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <g>
        <path d="M6.663 3.269 L6.631 2.646 C6.611 2.246 6.93 1.91 7.33 1.91 L8.67 1.91 C9.07 1.91 9.389 2.246 9.369 2.646 L9.337 3.269 C9.324 3.532 9.459 3.779 9.686 3.911 L10.698 4.495 C10.926 4.626 11.208 4.619 11.428 4.476 L11.953 4.137 C12.289 3.92 12.739 4.028 12.939 4.375 L13.609 5.535 C13.809 5.882 13.678 6.326 13.322 6.508 L12.766 6.793 C12.532 6.912 12.385 7.153 12.385 7.416 L12.385 8.584 C12.385 8.847 12.532 9.088 12.766 9.207 L13.322 9.492 C13.678 9.674 13.809 10.118 13.609 10.465 L12.939 11.625 C12.739 11.972 12.289 12.08 11.953 11.863 L11.428 11.524 C11.208 11.381 10.926 11.374 10.698 11.505 L9.686 12.089 C9.459 12.221 9.324 12.468 9.337 12.731 L9.369 13.354 C9.389 13.754 9.07 14.09 8.67 14.09 L7.33 14.09 C6.93 14.09 6.611 13.754 6.631 13.354 L6.663 12.731 C6.676 12.468 6.541 12.221 6.314 12.089 L5.302 11.505 C5.074 11.374 4.792 11.381 4.572 11.524 L4.047 11.863 C3.711 12.08 3.261 11.972 3.061 11.625 L2.391 10.465 C2.191 10.118 2.322 9.674 2.678 9.492 L3.234 9.207 C3.468 9.088 3.615 8.847 3.615 8.584 L3.615 7.416 C3.615 7.153 3.468 6.912 3.234 6.793 L2.678 6.508 C2.322 6.326 2.191 5.882 2.391 5.535 L3.061 4.375 C3.261 4.028 3.711 3.92 4.047 4.137 L4.572 4.476 C4.792 4.619 5.074 4.626 5.302 4.495 L6.314 3.911 C6.541 3.779 6.676 3.532 6.663 3.269 Z" />
        <path d="M8.114 5.958 L6.189 8.169 C6.076 8.298 6.168 8.5 6.339 8.5 L7.558 8.5 C7.684 8.5 7.778 8.614 7.755 8.737 L7.538 9.874 C7.5 10.074 7.752 10.196 7.886 10.042 L9.811 7.831 C9.924 7.702 9.832 7.5 9.661 7.5 L8.442 7.5 C8.316 7.5 8.222 7.386 8.245 7.263 L8.462 6.126 C8.5 5.926 8.248 5.804 8.114 5.958 Z" />
      </g>
    </svg>
  );
}

export function Redo({
  size = 24,
  ...props
}: React.SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.833"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
      className="rotate-180"
    >
      <g>
        <path d="M13.25 6.5 H6.25 A3.5 3.5 0 0 0 6.25 13.5 H9.75" />
        <path d="M10 3.25 L13.25 6.5 L10 9.75" />
      </g>
    </svg>
  );
}

export function Clock({
  size = 24,
  ...props
}: React.SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.833"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <g>
        <circle cx="8" cy="8" r="6" />
        <path d="M8 4.75 L8 8 L10.5 9.5" />
      </g>
    </svg>
  );
}

export function ChevronsLeft({
  size = 24,
  ...props
}: React.SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.833"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <g transform="rotate(180 8 8)">
        <path d="M3.75 4.5 L7.25 8 L3.75 11.5" />
        <path d="M8.75 4.5 L12.25 8 L8.75 11.5" />
      </g>
    </svg>
  );
}

export function ChevronsRight({
  size = 24,
  ...props
}: React.SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.833"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <g>
        <path d="M3.75 4.5 L7.25 8 L3.75 11.5" />
        <path d="M8.75 4.5 L12.25 8 L8.75 11.5" />
      </g>
    </svg>
  );
}
