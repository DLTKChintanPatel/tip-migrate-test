// LINT_TAG F807EF2F15BC1C0135645074A704F3E80FCF27DFEE60FCA7E4494044605E450B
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
