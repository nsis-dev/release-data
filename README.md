# @nsis/release-data

Canonical dataset of NSIS releases — versions, download URLs, file sizes and SHA1/SHA256/SHA512 hashes for the installer, Windows ZIP, special builds (logging, large strings) and source tarball of every release.

## Endpoint

Once published, the dataset is available at:

```
https://nsis-dev.github.io/release-data/versions.json
```

The file conforms to [`versions.schema.json`](https://nsis-dev.github.io/release-data/versions.schema.json).

## Import

```ts
import versions from '@nsis/release-data/versions.json' with { type: 'json' };
```

## License

[CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/)
