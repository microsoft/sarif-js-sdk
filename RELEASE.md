# Release Process

1. Update the version of the package you intend to publish and its lockfile
   entries, then merge the changes to `main`.
2. In GitHub Actions, open **Publish**, select **Run workflow** on `main`, and
   choose the package and npm dist-tag (`latest` or `beta`). Prerelease versions
   must use `beta`.
3. The workflow builds and tests the SDK, publishes the selected package to npm,
   and then creates a GitHub release tagged `<package>@<version>` at the commit
   that was published (for example, `sarif-builder@1.0.0-beta.2`).

Before running the workflow, configure the GitHub environment `npm-publish` to
allow deployments only from the `main` branch (no tags). Add `NODE_AUTH_TOKEN`
as an environment secret with npm publish access to the selected `@microsoft`
package. Remove any repository-level copy of `NODE_AUTH_TOKEN`. CI runs a publish
dry-run for each package without using that secret.

If publishing succeeds but GitHub release creation fails, do not republish the
same version. Verify the package version on npm and the source commit in the
workflow run, then create the missing GitHub release at that commit. Mark it as
a prerelease if the npm version is a prerelease, and do not mark a `beta`
publication as latest. If a tag already exists, verify its target before using
it for the release; do not move it.
