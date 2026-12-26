# openmediavault-docker-compose

This package adds Docker Compose management pages and backup, restore, and prune
tools to openmediavault. It requires openmediavault 8 or later and an installed
Docker Engine with the Compose plugin.

## Build the Debian package

Build on a Debian-based Linux system with `dpkg-deb` installed. From the
repository root, stage only the package files and build the `.deb`:

```sh
set -eu

package=openmediavault-docker-compose
version=$(sed -n 's/^Version: //p' DEBIAN/control)
build_dir=$(mktemp -d)
trap 'rm -rf "$build_dir"' EXIT

mkdir "$build_dir/$package"
cp -a DEBIAN usr var "$build_dir/$package/"
dpkg-deb --build --root-owner-group \
  "$build_dir/$package" "./${package}_${version}_all.deb"
```

The resulting file is written to the repository root. The staging step keeps
repository metadata and other development files out of the package.

## Install

On an openmediavault system, install the built package with:

```sh
sudo apt install ./openmediavault-docker-compose_1.0.0_all.deb
```

Replace the version in the filename if the version in `DEBIAN/control` changes.
