import React from "react";
import { ThemeProvider } from "@/components/theme-provider";
import { ModeToggle } from "@/components/mode-toogle";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "./components/ui/button";

const App = () => {
  return (
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <div className="min-h-screen bg-background text-foreground">
        <header className="border-b">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold">My App</h1>
            <ModeToggle />
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Dark Mode Demo</CardTitle>
                <CardDescription>
                  This is a demonstration of dark mode with shadcn/ui and Vite
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  Toggle the theme using the button in the header to see the
                  dark mode in action.
                </p>
                <div className="flex gap-2">
                  <Button>Primary Button</Button>
                  <Button variant="secondary">Secondary Button</Button>
                  <Button variant="outline">Outline Button</Button>
                  <Button variant="destructive">Destructive Button</Button>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Light Mode</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>This card looks great in both light and dark themes!</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Dark Mode</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Automatically adapts to your theme preference.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </ThemeProvider>
  );
};

export default App;
