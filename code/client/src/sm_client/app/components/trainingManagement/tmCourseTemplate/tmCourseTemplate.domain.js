// LINT_TAG CE8E6BF8D47F847CAA56D365B76EEEC1C6332C25DB973C3BB17BCED70B21D593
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
        this.tmSetup = {};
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
