# Portfolio and application resumes

Edit the four Ashish_Singh role files here. The shared layout, project descriptions and credentials live in `resume-common.tex`. The original corrected source is retained for reference and excluded from builds.

| Source suffix | Intended use | Pages |
| --- | --- | --- |
| Backend | Python, API development and SDE roles | 1 |
| FullStack | React and API development | 1 |
| Systems | Rust, networking and local applications | 1 |
| Master | Extended project and publication history | 2 |

Run `pnpm resume:sync` from the repository root with Tectonic installed. Set `TECTONIC_PATH` to the executable if required. For a local TeX Live installation with Latin Modern Sans, set `RESUME_ENGINE` to `xelatex` before running the command.

The script builds all four files in a temporary folder before copying PDFs to `apps/portfolio/public/documents/`. It also copies the backend PDF to `Ashish_Singh_Resume.pdf` so the portfolio link stays stable. The site build does not need a TeX installation.

Keep phone numbers out of Git. For a private copy, compile a separate local wrapper outside the repository that defines `\PrivatePhone` before loading a role file. Run the compiler from this directory with a private output directory.

Check page counts with pdfinfo and reading order with pdftotext. Review project links and contact details before committing the sources and public PDFs together.
