// LINT_TAG D8B216130A5ECA881B76903DACF081EB47373D78B409F9DC4533D051F79E817C
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AllocationStatusDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.queryData = {
            "active": true
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.isDefaultNewCheckBoxReadOnly = false;
        this.disableBtn = {
            "First":    true,
            "Prev":     true,
            "Next":     false,
            "Last":     false,
            "New":      false,
            "Delete":   false,
            "Accept":   true,
            "Cancel":   true,
            "Reactive": true
        };
    }

    setBrowseModeBtnState() {
        let index = this.currentRecordIndex;
        if (this.originalGridData.length > 1) {
            this.disableBtn = {
                "First":    index == 0,
                "Prev":     index == 0,
                "Next":     index == (this.originalGridData.length - 1),
                "Last":     index == (this.originalGridData.length - 1),
                "New":      false,
                "Delete":   false,
                "Accept":   true,
                "Cancel":   true,
                "Reactive": true
            };
        } else {
            this.disableBtn = {
                "First":    true,
                "Prev":     true,
                "Next":     true,
                "Last":     true,
                "New":      false,
                "Delete":   this.originalGridData.length == 0,
                "Accept":   true,
                "Cancel":   true,
                "Reactive": true
            };
        }
    }

    setEditModeBtnState() {
        this.disableBtn = {
            "First":    true,
            "Prev":     true,
            "Next":     true,
            "Last":     true,
            "New":      true,
            "Delete":   true,
            "Accept":   false,
            "Cancel":   false,
            "Reactive": true
        };
    }

    dumpToLog () {
        $log.info( 'allocationStatusDomain ', AP.get( this ) );
    }

    static factory () {
        return new AllocationStatusDomain();
    }
}

export default AllocationStatusDomain;
