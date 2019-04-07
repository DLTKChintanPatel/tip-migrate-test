'use strict';
import $log from 'hlog';

class InventoryStausDomain {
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
            First: true,
            Prev: true,
            Next: false,
            Last: false,
            New: false,
            Delete: false,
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
    }


    setBrowseModeBtnState() {

        let index = this.currentRecordIndex;


        if (this.visibleItems.length > 1) {

            this.disableBtn = {
                First: index == 0,
                Prev: index == 0,
                Next: index == (this.visibleItems.length - 1),
                Last: index == (this.visibleItems.length - 1),

                New: false,

                Delete: false,
                Accept: true,
                Cancel: true,
                Reactive: true
            }
        }
        else {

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
    static factory () {
        return new InventoryStausDomain();
    }
}

export default InventoryStausDomain;