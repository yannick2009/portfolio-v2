# Run commands using just
# Usage: just <command>
# Example: just dev
# Commands:
alias d := dev
alias b := build
alias p := preview

default:
    just --list

# launch the development server
dev:
    npm run dev

# remove the build output
clean:
    rm -rf dist

# build the static site into dist/
build:
    just clean && npm run build

# build the site and serve it locally
preview:
    just build && npm run preview
