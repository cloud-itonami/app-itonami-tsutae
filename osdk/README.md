<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tsutae — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tsutae-v1`
- **Display Name**: Tsutae Device Manufacturing Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `tsutaeDeviceManufacturingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `tsutaeDeviceManufacturingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DeviceOrder` (PK: `entityId`) — A customer or internal order for a Tsutae handheld communication device, tracking procurement through production.
- `ChassisAssembly` (PK: `entityId`) — A physical chassis assembly record for a Tsutae device, tracking HPDC aluminum chassis fabrication and attachment.
- `PcbSmtRecord` (PK: `entityId`) — A printed circuit board surface-mount technology record tracking component placement and soldering for a Tsutae device.
- `FirmwareLoadRecord` (PK: `entityId`) — A record of firmware flashing and attestation verification for a Tsutae device.
- `FinalQcRecord` (PK: `entityId`) — A final quality control record for a completed Tsutae device, capturing inspection results and disposition.
- `RecyclingIntake` (PK: `entityId`) — A record of device recycling intake, tracking end-of-life device return and material recovery.
