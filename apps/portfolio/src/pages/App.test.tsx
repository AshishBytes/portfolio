import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AppProviders } from "../app/providers";
import App from "../App";

function renderRoute(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppProviders>
        <App />
      </AppProviders>
    </MemoryRouter>,
  );
}

describe("portfolio routes and interactions", () => {
  it("renders the homepage and its primary portfolio features", async () => {
    renderRoute("/");
    expect(await screen.findByRole("heading", { level: 1 })).toHaveTextContent(
      "Ashish Singh",
    );
    expect(
      screen.getByText(
        "I build backend systems and software tools, with experience in distributed services, automation, and API integrations.",
      ),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole("list", { name: "Areas of practice" }))
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual([
      "Backend Systems",
      "Distributed Services",
      "Machine Learning",
      "Web3",
    ]);
    expect(
      await screen.findByRole("heading", {
        name: "Projects with a systems core",
      }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Articles" })).toBeNull();
    expect(screen.queryByRole("link", { name: "Writing" })).toBeNull();
    expect(await screen.findByAltText("Ashish Singh")).toBeInTheDocument();
    expect(
      screen.getByText("Verified Discord bot - 585K+ users - 850+ servers"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Available for work — contact" }),
    ).toHaveAttribute("href", "/contact");
    expect(
      screen.getByRole("heading", {
        name: "Mobile Security – Light on Security Threats",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: /read paper/i })[0],
    ).toHaveAttribute("href", "https://doi.org/10.46338/ijetae0224_04");
    const family = screen.getByRole("region", { name: "Meld by AshishBytes" });
    for (const name of ["MeldHop", "MeldCut"]) {
      expect(within(family).getByRole("heading", { name }).closest("a")).toHaveAttribute("href", "/projects/" + name.toLowerCase());
    }
    expect(document.querySelector('a[href="/projects/reef-platform"]')).toBeInTheDocument();
  });

  it("switches the about card between focus and experiments", async () => {
    const user = userEvent.setup();
    renderRoute("/");

    expect(
      await screen.findByText("Backend systems & automation", {}, { timeout: 10000 }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("APIs · Python · Distributed services"),
    ).toBeInTheDocument();
    const sideProjects = screen.getByRole("list", { name: "Side projects" });
    expect(within(sideProjects).getByText("DocQA Tutor")).toBeInTheDocument();
    expect(within(sideProjects).getByText("TripLedger")).toBeInTheDocument();
    expect(within(sideProjects).queryByText("Blockchain relayer")).toBeNull();

    await user.click(screen.getByRole("tab", { name: "Experiments" }));
    const activeExperiments = screen.getByRole("list", {
      name: "Active experiments",
    });
    expect(
      within(activeExperiments).getByText("MeldCut"),
    ).toBeInTheDocument();
    expect(
      within(activeExperiments).getByText("StreamSync Capture Studio"),
    ).toBeInTheDocument();
    expect(within(activeExperiments).getByText("MeldCut").closest("a")).toHaveAttribute("href", "/projects/meldcut");
    expect(screen.getByRole("link", { name: "All projects" })).toHaveAttribute(
      "href",
      "/projects",
    );
  });

  it("renders a project case study from its stable slug", async () => {
    renderRoute("/projects/docqa-tutor");
    expect(
      await screen.findByRole("heading", { name: "DocQA Tutor" }),
    ).toBeInTheDocument();
    expect(
      await screen.findByText(/offline academic tutor and document QA system/i),
    ).toBeInTheDocument();
  });

  it("shows a real not-found page for unknown routes", async () => {
    renderRoute("/missing-route");
    expect(
      await screen.findByRole("heading", { name: "This page isn’t here." }),
    ).toBeInTheDocument();
  });

  it("hides the gated blog route and footer writing link", async () => {
    renderRoute("/blog");
    expect(
      await screen.findByRole("heading", { name: "This page isn’t here." }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Writing" })).toBeNull();
    expect(
      screen.getByRole("link", { name: "Send a message" }),
    ).toHaveAttribute("href", "/contact");
    expect(screen.getByRole("contentinfo")).toHaveTextContent(/© \d{4} Ashish Singh/);
  });

  it("preserves the old video studio address", async () => {
    renderRoute("/projects/ai-video-studio");
    expect(await screen.findByRole("heading", { name: "MeldCut" })).toBeInTheDocument();
  });

  it("opens mobile navigation and follows a route link", async () => {
    const user = userEvent.setup();
    renderRoute("/");
    await user.click(
      screen.getByRole("button", { name: "Open navigation menu" }),
    );
    const mobileNavigation = screen.getByRole("navigation", {
      name: "Mobile navigation",
    });
    await user.click(
      mobileNavigation.querySelector('a[href="/about"]') as HTMLAnchorElement,
    );
    expect(
      await screen.findByRole("heading", {
        name: "Building useful systems with care.",
      }),
    ).toBeInTheDocument();
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Open navigation menu" }),
      ).toBeInTheDocument(),
    );
  });

  it("shows direct email and professional profiles when no form endpoint is configured", async () => {
    renderRoute("/contact");
    expect(
      await screen.findByRole("heading", { name: "Start a conversation." }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("textbox", { name: "Name" }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Email Ashish Singh" }),
    ).toHaveAttribute("href", "mailto:official.ashishbytes@gmail.com");
    expect(
      screen.getByRole("navigation", { name: "Professional profiles" }),
    ).toBeInTheDocument();
    const profiles = within(
      screen.getByRole("navigation", { name: "Professional profiles" }),
    );
    expect(profiles.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "target",
      "_blank",
    );
    expect(profiles.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "target",
      "_blank",
    );
  });
});
