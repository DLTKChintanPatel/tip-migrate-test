// LINT_TAG A1728F183F554C8BDBDBC256D735BD46CE4AB96D1FE1784FA81BD43385588FEA
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmCourseTemplateDomain {

    constructor () {
        this.clear();
    }

    clear () {
        AP.set(this, {});
        this.recordEdited = false;
        this.newRecord = false;
        this.relationDataEdited = false;
        this.saveDataDisable = true;
        this.isScreenReadOnly = false;
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.tmCourseTemplateListGridData = [];
        this.query = {};
        this.activeRecords = true;
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    dumpToLog () {
        $log.info( 'tmCourseTemplate ', AP.get( this ) );
    }

    saveCancel() {
        this.recordEdited = false;
        this.saveDataDisable = true;
    }

    static factory () {
        return new TmCourseTemplateDomain();
    }
}

export default TmCourseTemplateDomain;
