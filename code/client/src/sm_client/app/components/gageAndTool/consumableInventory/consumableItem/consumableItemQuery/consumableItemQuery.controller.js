// LINT_TAG D18CCA14DAA74014020847AAB909CC289FAB91244193C14C9D818781506A351C
'use strict';

import ConsumableItemController from '../consumableItem.controller';
import { openAssetCategoryFindForm } from '../../../../common/assetCategoryFindForm/assetCategoryFindForm.controller';
import { openManufacturerFindForm } from '../../../../common/manufacturerFindForm/manufacturerFindForm.controller';

class ConsumableItemQueryController extends ConsumableItemController {
    constructor(dataService, consumableItemDomain, consumableItemQueryService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("consumableitemquery", dataService, consumableItemDomain, consumableItemQueryService, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.consumableItemQueryService = consumableItemQueryService;
    }

    clearQuery() {
        this.domain.active = true;
        this.domain.queryData = {};
    }

    openAssetCategoryFindForm() {
        openAssetCategoryFindForm(this, false);
    }

    assetCategoryFindFormGridClickOK(row) {
        if (row) {
            this.domain.queryData.category = row.caCategory;
        }
    }

    openManufacturerFindForm() {
        openManufacturerFindForm(this);
    }

    manufacturerFindFormGridClickOK(rows) {
        if (rows) {
            this.domain.queryData.manufacturer = rows[0].manufacturer;
        }
    }

    queryData() {
        let params = {
            "itemNumber":   this.domain.queryData.itemNumber,
            "itemDesc":     this.domain.queryData.itemDesc,
            "category":     this.domain.queryData.category,
            "manufacturer": this.domain.queryData.manufacturer,
            "cost":         this.domain.queryData.cost,
            "rStatus":      this.domain.active ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
        };
        this.consumableItemQueryService.getConsumableItemList(params).then(data =>{
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.consumableItemList ? data.consumableItemList : [];
                this.domain.currentSelectedRecord = null;
                this.domain.gridSettings = {};
                this.navToListTab();
            }
        });
    }
}

export default ConsumableItemQueryController;