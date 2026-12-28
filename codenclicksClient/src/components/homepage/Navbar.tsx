import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { ChevronDown, Menu } from "lucide-react"
import { cn } from "cn"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { BRAND_CONTACT, NAV_DROPDOWN_SERVICES } from "@/data/homepage"

interface NavbarProps {
  onOpenBrief: (scope?: string) => void
  onNavigate?: (href: string) => void
}

interface NavItem {
  label: string
  href: string
  badge?: string
  hasDropdown?: boolean
}

const CENTER_LINKS: NavItem[] = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Solutions", href: "#engineering", hasDropdown: true },
  { label: "Services", href: "#proof", badge: "NEW" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
]

export function Navbar({ onOpenBrief, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = React.useState(false)
  const [dropdownOpen, setDropdownOpen] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const dropdownRef = React.useRef<HTMLLIElement>(null)

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  React.useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false)
      }
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDropdownOpen(false)
    }
    document.addEventListener("mousedown", handleOutside)
    document.addEventListener("keydown", handleKey)
    return () => {
      document.removeEventListener("mousedown", handleOutside)
      document.removeEventListener("keydown", handleKey)
    }
  }, [])

  const handleNavigate = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setDropdownOpen(false)
    setMobileOpen(false)
    if (onNavigate && href.startsWith("#")) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  return (
    <header
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-40 px-4 transition-[padding] duration-300 ease-out sm:px-6",
        scrolled ? "pt-0" : "pt-4"
      )}
    >
      <nav
        aria-label="Primary navigation"
        className={cn(
          "pointer-events-auto relative mx-auto flex h-[56px] max-w-[1060px] items-center justify-between px-3 backdrop-blur-xl transition-[background-color,border-color,border-radius,box-shadow] duration-300 ease-out sm:px-4",
          scrolled
            ? "rounded-t-none rounded-b-2xl border border-t-0 border-white/12 bg-[#080A0E]/82 shadow-[0_14px_40px_-14px_rgba(0,0,0,0.75)]"
            : "rounded-2xl border border-white/12 bg-[#0B0D12]/68 shadow-[0_10px_34px_-12px_rgba(0,0,0,0.65)]"
        )}
      >
        {/* Left: Brand Logo */}
        <a
          href="#top"
          onClick={(e) => handleNavigate(e, "#top")}
          aria-label="Code N Clicks home"
          className="flex shrink-0 items-center rounded-lg px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6CFC]"
        >
          <img
            src="/logo-footer.png"
            alt="Code N Clicks IT Solutions"
            width={148}
            height={32}
            className="h-7 w-auto object-contain sm:h-[30px]"
          />
        </a>

        {/* Center: Navigation Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {CENTER_LINKS.map((item) => {
            if (item.hasDropdown) {
              return (
                <li key={item.label} ref={dropdownRef} className="relative">
                  <button
                    type="button"
                    aria-expanded={dropdownOpen}
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-[13.5px] font-medium text-white/75 transition-colors hover:bg-white/[0.08] hover:text-white"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "size-3.5 text-white/50 transition-transform duration-200",
                        dropdownOpen && "rotate-180"
                      )}
                    />
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.16 }}
                        className="absolute top-[calc(100%+14px)] left-1/2 w-[480px] -translate-x-1/2 rounded-2xl border border-white/12 bg-[#0B0E14]/95 p-5 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.85)] backdrop-blur-xl"
                      >
                        <div className="grid grid-cols-2 gap-5">
                          {NAV_DROPDOWN_SERVICES.map((col) => (
                            <div key={col.group} className="space-y-2">
                              <div className="px-2.5 text-[11px] font-semibold tracking-wider text-white/40 uppercase">
                                {col.group}
                              </div>
                              <ul className="space-y-0.5">
                                {col.items.map((sub) => (
                                  <li key={sub.label}>
                                    <a
                                      href={sub.href}
                                      onClick={(e) =>
                                        handleNavigate(e, sub.href)
                                      }
                                      className="block rounded-lg px-2.5 py-2 transition-colors hover:bg-white/[0.07]"
                                    >
                                      <div className="text-[13px] font-medium text-white">
                                        {sub.label}
                                      </div>
                                      <div className="text-[11.5px] text-white/50">
                                        {sub.desc}
                                      </div>
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            }

            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavigate(e, item.href)}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13.5px] font-medium text-white/75 transition-colors hover:bg-white/[0.08] hover:text-white"
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="rounded bg-[#0D6CFC]/22 px-1.5 py-0.5 text-[9.5px] font-semibold tracking-wide text-[#6DA8FF] uppercase">
                      {item.badge}
                    </span>
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right: Twin Action Buttons */}
        <div className="flex items-center gap-2">
          <a
            href={BRAND_CONTACT.phoneHref}
            className="hidden items-center justify-center rounded-lg bg-white/[0.08] px-3.5 py-2 text-[13px] font-medium text-white transition-colors hover:bg-white/[0.14] sm:inline-flex"
          >
            Book Call
          </a>
          <button
            type="button"
            onClick={() => onOpenBrief("Custom Software")}
            className="hidden items-center justify-center rounded-lg bg-white px-4 py-2 text-[13px] font-medium text-[#0B0D12] transition-colors hover:bg-white/90 sm:inline-flex"
          >
            Contact
          </button>

          {/* Mobile Drawer Trigger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex size-9 items-center justify-center rounded-lg bg-white/[0.08] text-white transition-colors hover:bg-white/[0.14] lg:hidden"
              >
                <Menu className="size-4" />
              </button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex h-full flex-col gap-6 pt-2">
                <SheetTitle className="sr-only">Navigation</SheetTitle>
                <img
                  src="/logo-footer.png"
                  alt="Code N Clicks IT Solutions"
                  width={156}
                  height={34}
                  className="h-8 w-auto object-contain"
                />

                <div className="flex flex-col divide-y divide-white/10">
                  {CENTER_LINKS.map((item) => (
                    <SheetClose asChild key={item.label}>
                      <a
                        href={item.href}
                        onClick={(e) => handleNavigate(e, item.href)}
                        className="flex items-center justify-between py-3.5 font-heading text-lg font-medium text-white/90 hover:text-[#C8FF3D]"
                      >
                        <span>{item.label}</span>
                        {item.badge && (
                          <span className="rounded bg-[#0D6CFC]/25 px-1.5 py-0.5 text-[10px] font-semibold text-[#6DA8FF] uppercase">
                            {item.badge}
                          </span>
                        )}
                      </a>
                    </SheetClose>
                  ))}
                </div>

                <div className="mt-auto grid grid-cols-2 gap-2.5 border-t border-white/10 pt-5">
                  <a
                    href={BRAND_CONTACT.phoneHref}
                    className="inline-flex items-center justify-center rounded-lg border border-white/15 py-2.5 text-sm font-medium text-white"
                  >
                    Book Call
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false)
                      onOpenBrief("Custom Software")
                    }}
                    className="inline-flex items-center justify-center rounded-lg bg-white py-2.5 text-sm font-medium text-[#0B0D12]"
                  >
                    Contact
                  </button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
