// LINT_TAG 374871F0EF76270A6D596C8AAEFF6C563CD973F2BEFAF8BB44D413432DD53128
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
        this.outStatusListForChangeStatus = [];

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
        this.clearCopyModalData();

        this.addCol = { "showLine": { 'val': true, 'display': 'ACTIVE' } };
        this.allAttachmentBarSettings = [];
        this.containerOpened = undefined;
    }

    clearCopyModalData() {
        this.copyRecordWIP = false;
        this.disableCopyModalGenerateBtn = false;
        this.numberOfCopies = 1;
        this.copyRecordGenerateList = [];
        this.containerCreateMethod = "I";
        this.receiverTransactionQtySum = null;
        this.associatedRecordQty = 0;
        this.gridListTotal = 0;
        this.associatedContainerQty = 0;
        this.duplicateAssociatedContainerQty = 0;
        // grandTotal = gridListTotal + associatedContainerQty + initialContainerQty - duplicateAssociatedContainerQty
        this.grandTotal = this.currentSelectedIM.initialContainerQty != null ? this.currentSelectedIM.initialContainerQty : 0;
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
