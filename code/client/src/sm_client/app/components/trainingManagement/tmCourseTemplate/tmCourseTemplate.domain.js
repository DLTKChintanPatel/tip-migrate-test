// LINT_TAG 5E0430D40DD87712D82AE778BDB7BEEF69B2F371C72B6385B8E613174DE40C61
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
        this.allAttachmentBarSettings = [];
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
