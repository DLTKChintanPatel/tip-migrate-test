// LINT_TAG D587873A92B3164ED3678891B81653379C6A91CE6C3801585622EEACF4AA1E89
'use strict';

import ConsumableItemController from '../consumableItem.controller';
import { openManufacturerFindForm } from '../../../../common/manufacturerFindForm/manufacturerFindForm.controller';

class ConsumableItemFormViewController extends ConsumableItemController {
    constructor(dataService, consumableItemDomain, consumableItemFormViewService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("consumableitemformview", dataService, consumableItemDomain, consumableItemFormViewService, $state, $q, $scope, $timeout, messageDialogBoxService);
        let self = this;
        if (this.domain.newRecord) {
            this.record = {};
        } else if (this.domain.currentSelectedRecord) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        } else {
            this.record = null;
        }
        this.makeCategoryListForDropDown();

        $scope.$on('CREATE_DATA', (event, arg) => {
            self.record = {};
        });
        $scope.$on('SAVE_DATA', (event, arg) => {
            self.validateAndSaveData();
        });
        $scope.$on('RECORD_CHANGED', (event, arg) => {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        });
    }

    canEdit() {
        return this.record && this.domain.active && this.domain.userHasEditAccess;
    }

    valueChanged() {
        this.domain.recordEdited = true;
    }

    openManufacturerFindForm() {
        openManufacturerFindForm(this);
    }

    manufacturerFindFormGridClickOK(rows) {
        if (rows) {
            this.record.manufacturer = rows[0].manufacturer;
        }
    }

    validateAndSaveData() {
        if (this.isNullOrEmpty(this.record.itemNumber)) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_CONSUMABLE_ITEM_NUM"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#itemNumber').focus();
            });
        } else {
            this.saveData(this.record);
        }
    }

    makeCategoryListForDropDown() {
        if (this.domain.assetCategoryList) {
            this.categoryList = angular.copy(this.domain.assetCategoryList).map(item => ({
                "id":   item.category,
                "name": item.category + (item.categoryDesc ? (' - ' + item.categoryDesc) : '')
            }))
                .sort((item1, item2) => item1.name < item2.name);
        } else {
            this.categoryList = [];
        }
    }
}

export default ConsumableItemFormViewController;