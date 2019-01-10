// LINT_TAG 2ECC5F6EF7CB6494A31EC0838EA1A49464F7FDEED7A1F8E1F9F68B52397EE8DA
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
            contractType: ''
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = 0;
        this.currentProjectGridResults = [];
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
    }

    dumpToLog() {
        $log.info('projectDomain ', AP.get(this));
    }

    static factory() {
        return new ProjectDomain();
    }
}

export default ProjectDomain;
