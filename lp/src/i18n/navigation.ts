import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

/** Link also stores the picked language; a plain `/` would bounce back to the stored one. */
export const { Link } = createNavigation(routing);
