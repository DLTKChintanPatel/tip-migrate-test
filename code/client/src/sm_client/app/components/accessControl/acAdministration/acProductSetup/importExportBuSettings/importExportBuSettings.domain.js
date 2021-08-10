// LINT_TAG B7F1568FF1CC9529DC06E084CF7727F063ACF7E017324C02AD9A2F3B857B13A1
const AP = new WeakMap();
class ImportExportBuSettingsDomain {
    constructor() {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
    }

    static factory() {
        return new ImportExportBuSettingsDomain();
    }
}

export default ImportExportBuSettingsDomain;