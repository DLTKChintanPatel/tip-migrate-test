// LINT_TAG C6AA032E89B7FF436F62681A4F776BB9579F29451EE7AF38A7265D3CF82DAEF7
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class KeywordDomain {
    constructor() {
        this.resetDomain();
    }

    setUserData(data) {
        this.userData = data;
    }

    resetDomain() {
        this.disableBtn = {
            "First":    true,
            "Prev":     true,
            "Next":     true,
            "Last":     true,
            "New":      true,
            "Delete":   true,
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

        this.resetQueryModel();
    }

    setQueryModeBtnState() {
        this.disableBtn = {
            "First":    true,
            "Prev":     true,
            "Next":     true,
            "Last":     true,
            "New":      false,
            "Delete":   true,
            "Accept":   true,
            "Cancel":   true,
            "Reactive": true
        };
    }

    setBrowseModeBtnState() {
        let index = this.currentRecordIndex;
        this.hideBtn.New = !this.isActiveQuery;
        this.hideBtn.Delete = !this.isActiveQuery;
        this.hideBtn.Accept = !this.isActiveQuery;
        this.hideBtn.Cancel = !this.isActiveQuery;
        this.hideBtn.Reactive = this.isActiveQuery;

        if (this.visibleItems.length > 1) {
            this.disableBtn = {
                "First": index == 0,
                "Prev":  index == 0,
                "Next":  index == (this.visibleItems.length - 1),
                "Last":  index == (this.visibleItems.length - 1),

                "New": false,

                "Delete": (this.visibleItems.length == 0)
                    || (this.currentRecordIndex == -1)
                    || (this.currentSelectedRecord.rstatus == 'I')
                    || (this.currentSelectedRecord.businessUnit != this.userData.businessUnit),

                "Accept":   true,
                "Cancel":   true,
                "Reactive": (this.currentRecordIndex == -1)
                    || (this.currentSelectedRecord.rstatus == 'A')
                    || (this.currentSelectedRecord.businessUnit != this.userData.businessUnit)
            };
        } else {
            this.disableBtn = {
                "First": true,
                "Prev":  true,
                "Next":  true,
                "Last":  true,

                "New": false,

                "Delete": (this.visibleItems.length == 0)
                    || (this.currentRecordIndex == -1)
                    || (this.currentSelectedRecord.rstatus == 'I')
                    || (this.currentSelectedRecord.businessUnit != this.userData.businessUnit),
                "Accept":   true,
                "Cancel":   true,
                "Reactive": (this.visibleItems.length == 0)
                    || (this.currentRecordIndex == -1)
                    || (this.currentSelectedRecord.rstatus == 'A')
                    || (this.currentSelectedRecord.businessUnit != this.userData.businessUnit)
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

    resetQueryModel() {
        this.queryModel = {
            "active":        true,
            "keyword":       '',
            "usingChildren": false
        };
    }

    recordUpdated(row) {
        let index = this.gridData.indexOf(this.currentSelectedRecord);
        this.gridData[index] = row;
        this.visibleItems[this.currentRecordIndex] = row;
        this.currentSelectedRecord = row;
    }

    recordInserted(row) {
        this.gridData.push(row);
        this.visibleItems.push(row);
        this.currentSelectedRecord = row;
        this.currentRecordIndex = this.visibleItems.length;
    }

    recordDeleted() {
        let index = this.gridData.indexOf(this.currentSelectedRecord);
        this.gridData.splice(index, 1);
        this.visibleItems.splice(this.currentRecordIndex, 1);

        this.currentSelectedRecord = this.visibleItems.length > 0 ?
            this.visibleItems[0] : {};

        this.currentRecordIndex = this.visibleItems.length > 0 ?
            0 : -1;
    }

    updateNavigationButtonState() {
        this.btnDisabled.first = this.currentSelectedRecord == 0;
    }

    static factory() {
        return new KeywordDomain();
    }
}

export default KeywordDomain;
