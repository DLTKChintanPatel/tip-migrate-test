// LINT_TAG 106EEA247165577916DC02BCB288CB3F5350B15BBE57902FF3260DFE84B7841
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
        this.gtLocations = [];
        this.allInventoryStatusListForChangeStatus = [];
        this.inventoryStatusListForChangeStatus = [];

        // List Tab
        this.inventoryMasterListGridData = [];
        this.currentInventoryMasterListGridResults = [];
        this.currentIMIndex = 0;
        this.currentSelectedIM = {};

        //Change Status
        this.statusChangedBy = '';
        this.changeStatusComment = '';
        this.inventoryStatus = '';
        this.numberOfCopies = 1;

        this.clearRequalificationData();

        this.addCol = { "showLine": { 'val': true, 'display': 'ACTIVE' } };
        this.allAttachmentBarSettings = [];
        this.containerOpened = undefined;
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
