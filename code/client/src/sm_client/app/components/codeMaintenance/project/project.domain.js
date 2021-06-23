// LINT_TAG B1A01B742450796A698FD9996951F61E0BB8C3CB40AD93F4A20A5854E42CDD1F
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ProjectDomain {
    constructor() {
        this.clear();
    }

    clear() {
        AP.set(this, {});
        this.active = true;
        this.includeChild = false;
        this.queryData = {
            "contractType": ''
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = 0;
        this.currentProjectGridResults = [];
        this.gridSettings = {};
        this.contractCodeOptions = [
            "",
            "DOD CONTRACT (FAR)",
            "DOD CONTRACT (NON-FAR)",
            "GRANT",
            "COOPERATIVE AGREEMENT",
            "OTHER AGREEMENT",
            "INTRAGOVERNMENTAL",
            "INTERGOVERNMENTAL",
            "MICROPURCHASE",
            "NON-DOD CONTRACT (FAR)",
            "NON-DOD CONTRACT (NON-FAR)",
            "INTERNATIONAL AGREEMENT",
        ];
        this.contractCodeOptions = this.contractCodeOptions.sort();
        this.gridSettings = {};
    }

    dumpToLog() {
        $log.info('projectDomain ', AP.get(this));
    }

    static factory() {
        return new ProjectDomain();
    }
}

export default ProjectDomain;
