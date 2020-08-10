// LINT_TAG 5CB3AC235FF09DCDD788BC4793837B6C8BCCD471318AD29B4511A6F1DDDB201D
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmCourseTemplateDomain {
    constructor () {
        this.isScreenReadOnly = false;
        this.clear();
        this.activeRecords = { "active": { 'val': true, 'display': 'ACTIVE' } };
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
        this.durationTypeList = [ 'H', 'D', 'W', 'M', 'Y' ];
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
