// LINT_TAG 6EF6467F5E647B6C08841646193953D525CE09292D2631704A53619CA68FC1E6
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
