// LINT_TAG 339A0F00C50BA6687A6248302E26F76B4248327B519659E39285BFEDF68F4C35
'use strict';

const AP = new WeakMap();

class InventoryMasterDomain {
    constructor() {
        AP.set(this, {});
        this.clear();
    }

    clear() {
        // General
        this.recordEdited = false;
        this.newRecord = false;
        this.copyRecordWIP = false;
        this.isScreenReadOnly = false;
        this.pwAdmin = {};
        this.imSetup = {};
        this.activeStatuses = [];
        this.allInventoryStatusList = [];
        this.statusListForChangeStatus = [];
        this.defaultForNewStatus = "";

        // List Tab
        this.inventoryMasterListGridData = [];
        this.currentInventoryMasterListGridResults = [];
        this.currentIMIndex = 0;
        this.currentSelectedIM = {};

        //Change Status
        this.statusChangedBy = '';
        this.changeStatusComment = '';
        this.inventoryStatus = '';

        this.clearRequalificationData();

        this.addCol = { "showLine": { 'val': true, 'display': 'ACTIVE' } };
    }

    clearRequalificationData() {
        this.dateOfRequalification = new Date();
        this.newShelfLifeExpirationDate = '';
        this.newRemainingRoomMinutes = '';
        this.requalifiedBy = '';
        this.authorizingDocument = '';
        this.requalificationAttachmentGrp = 0;
    }

    clearIdentificationTab() {
        this.isIMTabEdited = false;
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.inventoryMasterListGridData.slice(),
            "paginate": false
        });
    }

    cancelChanges() {
        this.recordEdited = false;
        this.copyRecordWIP = false;
        this.clearIdentificationTab();
    }

    static factory() {
        return new InventoryMasterDomain();
    }
}

export default InventoryMasterDomain;
