// LINT_TAG 39461B3F858B2386E323700C5AB5181A1AB2DA44C39E1DF41FC1DAC9F94B55D9
'use strict';

import ConsumableInventoryController from '../consumableInventory.controller';
import { openConsumableItemFindForm } from '../../../../common/consumableItemFindForm/consumableItemFindForm.controller';
import { openStockRoomLocFindForm } from '../../../../common/stockRoomLocFindForm/stockRoomLocFindForm.controller';

class ConsumableInventoryQueryController extends ConsumableInventoryController {
    constructor(dataService, consumableInventoryDomain, consumableInventoryQueryService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("consumableinventoryquery", dataService, consumableInventoryDomain, consumableInventoryQueryService, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.consumableInventoryQueryService = consumableInventoryQueryService;
    }

    clearQuery() {
        this.domain.active = true;
        this.domain.queryData = {};
    }

    openConsumableItemFindForm() {
        openConsumableItemFindForm(this);
    }

    consumableItemFindFormGridClickOK(row) {
        if (row) {
            this.domain.queryData.itemNumber = row.itemNumber;
        }
    }

    openStockRoomLocFindForm() {
        openStockRoomLocFindForm(this, false);
    }

    stockRoomLocFindFormGridClickOK(rows) {
        if (rows) {
            this.domain.queryData.location = rows[0].location;
        }
    }

    queryData() {
        let params = {
            ...this.domain.queryData,
            "rStatus":      this.domain.active ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
        };
        this.consumableInventoryQueryService.getConsumableInventoryList(params).then(data =>{
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.consumableInventoryList ? data.consumableInventoryList : [];
                this.domain.currentSelectedRecord = null;
                this.domain.gridSettings = {};
                this.navToListTab();
            }
        });
    }
}

export default ConsumableInventoryQueryController;