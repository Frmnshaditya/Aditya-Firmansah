import { ArrowLeftRight, Database } from "lucide-react";

interface TechLogoProps {
  name: string;
  className?: string;
}

export function TechLogo({ name, className = "w-4 h-4 shrink-0" }: TechLogoProps) {
  switch (name) {
    case "HTML5":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#E34F26" d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" />
          <path fill="#EF652A" d="M12 3.6v16.8l6-1.5L19.3 3.6H12z" />
          <path fill="#FFF" d="M12 9.4H8.6L8.4 7H12V4.7H5.9l.6 7H12V9.4zm0 6l-.1.03-2.5-.68-.16-1.8H6.9l.3 3.55L12 17.85V15.4z" />
          <path fill="#FFF" d="M12 9.4v2.3h3.2l-.3 3.1L12 15.4v2.45l4.75-1.3.04-.45.55-6.1.06-.6H12zm0-4.7V7h5.8l.2-2.3H12z" />
        </svg>
      );

    case "CSS3":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#1572B6" d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" />
          <path fill="#33A9DC" d="M12 3.6v16.8l6-1.5L19.3 3.6H12z" />
          <path fill="#FFF" d="M12 9.2H6.5l.2 2.3H12V9.2zm0-4.5H6.1l.2 2.3H12V4.7zm0 10.7l-.02.01-2.5-.68-.16-1.8H7l.3 3.55L12 17.85V15.4z" />
          <path fill="#FFF" d="M12 9.2v2.3h2.9l-.28 3.1L12 15.4v2.45l4.75-1.3.42-4.65.17-1.95.22-2.95.2-2.3H12V7h3.3l-.2 2.2H12z" />
        </svg>
      );

    case "JavaScript":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="22" height="22" x="1" y="1" rx="2" fill="#F7DF1E" />
          <path
            fill="#111"
            d="M12.7 16.5c.35.57.8 1 1.6 1 .67 0 1.1-.33 1.1-.8 0-.55-.44-.75-1.18-1.08l-.4-.17c-1.17-.5-1.95-1.12-1.95-2.44 0-1.22.93-2.15 2.38-2.15 1.03 0 1.77.36 2.3 1.3l-1.26.8c-.28-.5-.58-.7-1.04-.7-.48 0-.78.3-.78.7 0 .48.3.68 1 .98l.4.17c1.38.59 2.16 1.2 2.16 2.55 0 1.46-1.15 2.26-2.7 2.26-1.5 0-2.48-.72-2.95-1.66l1.32-.76zm-5.28.14c.25.45.48.83 1.04.83.53 0 .87-.2.87-1.02V10.9h1.62v5.57c0 1.69-.99 2.46-2.43 2.46-1.3 0-2.06-.67-2.44-1.48l1.34-.81z"
          />
        </svg>
      );

    case "React.js":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#087EA4" />
          <g fill="none" stroke="#087EA4" strokeWidth="1.5">
            <ellipse cx="12" cy="12" rx="10" ry="3.9" />
            <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );

    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#06B6D4"
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z"
          />
        </svg>
      );

    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#339933"
            d="M12 1.8L2.8 7.1v10.6L12 23l9.2-5.3V7.1L12 1.8z"
          />
          <path
            fill="#FFF"
            d="M12 5.3l6.2 3.6v7L12 19.5l-6.2-3.6v-7L12 5.3zm0 2.3l-4.2 2.4v4.8L12 17.2l4.2-2.4V10L12 7.6z"
          />
          <text
            x="12"
            y="14"
            textAnchor="middle"
            fontSize="5.5"
            fontWeight="900"
            fill="#FFF"
            fontFamily="monospace"
          >
            JS
          </text>
        </svg>
      );

    case "Express.js":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect
            x="1"
            y="4"
            width="22"
            height="16"
            rx="2.5"
            className="fill-black dark:fill-white"
          />
          <text
            x="12"
            y="15.2"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="800"
            className="fill-white dark:fill-black"
            fontFamily="sans-serif"
          >
            ex
          </text>
        </svg>
      );

    case "REST API":
      return <ArrowLeftRight className={`${className} text-[#0047ff]`} strokeWidth={2.5} />;

    case "MySQL":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="22" height="22" x="1" y="1" rx="3" fill="#4479A1" />
          <path
            fill="#FFF"
            d="M16.8 14.9c-.6 0-1.1.1-1.5.3-.3-.6-.9-1.8-1.9-2.8-1.1-1.1-2.6-2.1-4.1-2.4.5.7 1.1 1.6 1.5 2.4-.5-.2-1-.4-1.6-.4-.7 0-1.3.2-1.8.5.7.2 1.3.7 1.8 1.2-.3.2-.6.5-.8.8.4-.1.9-.2 1.4-.1.9.1 1.6.6 2.1 1.1-.4.1-.8.2-1.2.4.7.2 1.5.3 2.3.1.9-.2 1.7-.7 2.2-1.3.5.3 1 .7 1.5 1.1.2.2.5.4.8.4-.1-.4-.4-.9-.7-1.3z"
          />
          <text
            x="12"
            y="7.6"
            textAnchor="middle"
            fontSize="5"
            fontWeight="900"
            fill="#F29111"
            fontFamily="sans-serif"
          >
            SQL
          </text>
        </svg>
      );

    case "Firebase":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#FFA000" d="M4.5 18.2L7.3 2.6c.1-.5.8-.7 1.1-.2l2.9 5.5L4.5 18.2z" />
          <path fill="#F57C00" d="M12.7 10.6l2.4-2.5c.3-.3.9-.2 1 .2l3.4 9.9-6.8-7.6z" />
          <path fill="#FFCA28" d="M4.5 18.2l11.2-10.3c.3-.3.8-.2.9.2l2.9 10.1-7.5 4.2-7.5-4.2z" />
        </svg>
      );

    case "Database Design":
      return <Database className={`${className} text-[#0047ff]`} strokeWidth={2.3} />;

    case "Figma":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#F24E1E" d="M8.5 2H12v6.6H8.5a3.3 3.3 0 110-6.6z" />
          <path fill="#FF7262" d="M12 2h3.5a3.3 3.3 0 110 6.6H12V2z" />
          <path fill="#A259FF" d="M8.5 8.6H12v6.6H8.5a3.3 3.3 0 110-6.6z" />
          <circle cx="15.3" cy="11.9" r="3.3" fill="#1ABCFE" />
          <path fill="#0ACF83" d="M8.5 15.2H12v3.3a3.3 3.3 0 11-3.5-3.3z" />
        </svg>
      );

    case "Git":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#F05032"
            d="M22.3 11.1L12.9 1.7a1.3 1.3 0 00-1.8 0L9.1 3.7l2.5 2.5a1.5 1.5 0 011.9 1.9l2.4 2.4a1.5 1.5 0 11-.9.9l-2.2-2.2v5.9a1.5 1.5 0 11-1.3-.1V9a1.5 1.5 0 01-.8-2L8.2 4.6 1.7 11.1a1.3 1.3 0 000 1.8l9.4 9.4a1.3 1.3 0 001.8 0l9.4-9.4a1.3 1.3 0 000-1.8z"
          />
        </svg>
      );

    case "GitHub":
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-black dark:fill-white`} aria-hidden="true">
          <path d="M12 1.8a10.2 10.2 0 00-3.22 19.88c.51.1.7-.22.7-.49v-1.72c-2.84.62-3.44-1.37-3.44-1.37-.46-1.18-1.14-1.49-1.14-1.49-.93-.64.07-.62.07-.62 1.03.07 1.57 1.06 1.57 1.06.92 1.57 2.4 1.12 2.99.85.09-.66.36-1.12.65-1.37-2.27-.26-4.66-1.13-4.66-5.05 0-1.12.4-2.03 1.05-2.75-.1-.26-.46-1.3.1-2.71 0 0 .86-.27 2.81 1.05a9.7 9.7 0 015.12 0c1.95-1.32 2.81-1.05 2.81-1.05.56 1.41.2 2.45.1 2.71.66.72 1.05 1.63 1.05 2.75 0 3.93-2.39 4.79-4.67 5.04.37.32.7.94.7 1.89v2.8c0 .27.18.6.7.49A10.2 10.2 0 0012 1.8z" />
        </svg>
      );

    case "VS Code":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#0065A9" d="M21.4 3.7L17 1.6c-.5-.2-1.1-.1-1.5.3L2.6 13.7c-.4.4-.4 1 0 1.4l1.1 1c.4.3 1 .3 1.4 0L21.9 3.9c-.1-.1-.3-.2-.5-.2z" />
          <path fill="#007ACC" d="M21.4 20.3L17 22.4c-.5.2-1.1.1-1.5-.3L2.6 10.3c-.4-.4-.4-1 0-1.4l1.1-1c.4-.3 1-.3 1.4 0l16.8 12.2c-.1.1-.3.2-.5.2z" />
          <path fill="#1F9CF0" d="M17 22.4c.5.2 1 .2 1.4-.1l3.1-1.5c.5-.2.8-.7.8-1.3V4.5c0-.6-.3-1.1-.8-1.3l-3.1-1.5c-.4-.2-1-.2-1.4.1v20.6z" />
        </svg>
      );

    default:
      return null;
  }
}
