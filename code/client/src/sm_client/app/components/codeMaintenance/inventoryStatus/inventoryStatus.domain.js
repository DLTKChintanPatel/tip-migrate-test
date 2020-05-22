// LINT_TAG 82BD633BAE318E53CC13854A7070C71A0C6B93469B9649D493F7A60B68C40E3D
'use strict';
import $log from 'hlog';

class InventoryStatusDomain {
    constructor () {
        this.clear();
    }

    clear () {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.gridData = [];
        this.currentCountryCodeGridResults = [];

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

        this.hideBtn = {
            "New":      false,
            "Delete":   false,
            "Accept":   false,
            "Cancel":   false,
            "Reactive": true
        };

        this.gridData = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
        this.visibleItems = [];
    }

    setBrowseModeBtnState() {
        let index = this.currentRecordIndex;

        if (this.visibleItems.length > 1) {
            this.disableBtn = {
                "First": index == 0,
                "Prev":  index == 0,
                "Next":  index == (this.visibleItems.length - 1),
                "Last":  index == (this.visibleItems.length - 1),

                "New": false,

                "Delete":   false,
                "Accept":   true,
                "Cancel":   true,
                "Reactive": true
            };
        } else {
            this.disableBtn = {
                "First": true,
                "Prev":  true,
                "Next":  true,
                "Last":  true,

                "New": false,

                "Delete":   this.visibleItems.length == 0,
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
    static factory () {
        return new InventoryStatusDomain();
    }
}

export default InventoryStatusDomain;