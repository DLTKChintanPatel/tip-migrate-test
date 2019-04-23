// LINT_TAG D378B408AD6B21CD23A61A0B869B208AB5C4623953CEA086FDEED68428412927
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmCourseTemplateDomain {

    constructor () {
        this.isScreenReadOnly = false;
        this.clear();
    }

    clear () {
        AP.set(this, {});
        this.recordEdited = false;
        this.newRecord = false;
        this.relationDataEdited = false;
        this.saveDataDisable = true;
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.tmCourseTemplateListData = [];
        this.query = {};
        this.activeRecords = true;
        this.durationTypeList = ['H', 'D', 'W', 'M', 'Y'];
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
