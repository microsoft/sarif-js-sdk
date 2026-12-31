# Release Process

1. Update the version of the package you intend to publish and its lockfile
   entries, then merge the changes to `main`.
2. In GitHub Actions, open **Publish**, select **Run workflow** on `main`, and
   choose the package and npm dist-tag (`latest` or `beta`). Prerelease versions
   must use `beta`. The `latest` dist-tag requires the current tip of `main`;
   start a fresh run rather than rerunning an older commit.
3. The workflow builds and tests the SDK, publishes the selected package to npm,
   and then creates a GitHub release tagged `<package>@<version>` at the commit
   that was published (for example, `sarif-builder@1.0.0-beta.2`).

Before the first release, configure the GitHub environment `npm-publish` to
allow deployments only from the `main` branch (no tags). In the npm settings for
each `@microsoft` package, add a [trusted publisher](https://docs.npmjs.com/trusted-publishers/)
with organization `microsoft`, repository `sarif-js-sdk`, workflow filename
`publish.yml`, and environment `npm-publish`. Allow direct publishing
(`npm publish`). No npm token is needed.

If publishing succeeds but GitHub release creation fails, do not republish the
same version. Verify the package version on npm and the source commit in the
workflow run, then create the missing GitHub release at that commit. Mark it as
a prerelease if the npm version is a prerelease, and do not mark a `beta`
publication as latest. If a tag already exists, verify its target before using
it for the release; do not move it.
