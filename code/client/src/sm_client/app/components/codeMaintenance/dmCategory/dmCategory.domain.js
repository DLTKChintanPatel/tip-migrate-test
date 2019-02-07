'use strict';


class DMCategoryDomain {
    constructor() {
        this.resetDomain();
    }

    setUserData(data){
        this.userData = data;
    }

    resetDomain() {

        this.disableBtn = {
            First: true,
            Prev: true,
            Next: true,
            Last: true,
            New: true,
            Delete: true,
            Accept: true,
            Cancel: true,
            Reactive: true
        };

        this.hideBtn={
            New: false,
            Delete: false,
            Accept: false,
            Cancel: false,
            Reactive: true 
        }

        this.gridData = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
        this.visibleItems = [];

        this.resetQueryModel();

    }

    setQueryModeBtnState() {

        this.disableBtn = {
            First: true,
            Prev: true,
            Next: true,
            Last: true,
            New: false,
            Delete: true,
            Accept: true,
            Cancel: true,
            Reactive: true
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
                First: index == 0,
                Prev: index == 0,
                Next: index == (this.visibleItems.length - 1),
                Last: index == (this.visibleItems.length - 1),

                New: false,

                Delete: (this.visibleItems.length == 0)
                    || (this.currentRecordIndex == -1)
                    || (this.currentSelectedRecord.rstatus == 'I')
                    || (this.currentSelectedRecord.businessUnit != this.userData.businessUnit),

                Accept: true,
                Cancel: true,
                Reactive: (this.currentRecordIndex == -1)
                    || (this.currentSelectedRecord.rstatus == 'A')
                    || (this.currentSelectedRecord.businessUnit != this.userData.businessUnit)
            }
        }
        else {

            this.disableBtn = {
                First: true,
                Prev: true,
                Next: true,
                Last: true,

                New: false,

                //@TODO:ARIF Here should be more restriction
                Delete: (this.visibleItems.length == 0)
                    || (this.currentRecordIndex == -1)
                    || (this.currentSelectedRecord.rstatus == 'I')
                    || (this.currentSelectedRecord.businessUnit != this.userData.businessUnit),
                Accept: true,
                Cancel: true,
                Reactive: (this.visibleItems.length == 0)
                    || (this.currentRecordIndex == -1)
                    || (this.currentSelectedRecord.rstatus == 'A')
                    || (this.currentSelectedRecord.businessUnit != this.userData.businessUnit)
            }
        }
    }

    setEditModeBtnState() {

        this.disableBtn = {
            First: true,
            Prev: true,
            Next: true,
            Last: true,
            New: true,
            Delete: true,
            Accept: false,
            Cancel: false,
            Reactive: true
        };
    }

    resetQueryModel() {
        this.queryModel = {
            active: true,
            dmCategory: '',
            dmCategoryDesc: ''
        }
    }

    recordUpdated(row) {
        //@TODO:ARIF After edit, the filter removed the field,
        //that is filtered out/ What should be the behaviour then?
        let index = this.gridData.indexOf(this.currentSelectedRecord);
        this.gridData[index] = row;
        this.visibleItems[this.currentRecordIndex] = row;
        this.currentSelectedRecord = row;
    }

    recordInserted(row) {

        //@TODO:ARIF User created a record but its not in the visibile list,
        //that is filtered out/ What should be the behaviour then?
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
        let total = this.recordList.length;
        this.btnDisabled.first = this.currentSelectedRecord == 0
    }

    static factory() {
        return new DMCategoryDomain();
    }
}

export default DMCategoryDomain;