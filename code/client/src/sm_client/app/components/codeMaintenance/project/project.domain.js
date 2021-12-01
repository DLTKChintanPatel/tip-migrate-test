// LINT_TAG 45D7729C746D359AB48240066954EB433E728D20B33BA3969EEB89B6B64F7003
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
            "contractType":  '',
            "usingChildren": false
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
