import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Search } from "lucide-react";

interface NavbarProps {
  query: string;
  setQuery: (query: string) => void;
  handleSearch: (query: string) => void;
  length: number;
}

export const Navbar = ({
  query,
  setQuery,
  handleSearch,
  length,
}: NavbarProps) => {
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const query = event.target.value;
    setQuery(query);
    handleSearch(query);
  };
  return (
    <nav>
      <div className="container flex items-center text-accent-foreground p-4 rounded-md">
        <InputGroup>
          <InputGroupInput
            placeholder="Search..."
            value={query}
            onChange={handleSearchChange}
          />
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">{length} results</InputGroupAddon>
        </InputGroup>
      </div>
    </nav>
  );
};
