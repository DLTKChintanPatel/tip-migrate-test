// LINT_TAG FEB42A5401C7AECC52AA8F0E44B02A39240E025799E60F2969B414CB0D1B5769
'use strict';

import CodeMaintenanceController from '../codeMaintenance.controller';
import { downloadFileFromServer } from '../../common/downloadFile/downloadFile.controller';
import { openToolTypeFindForm } from '../../common/toolTypeFindForm/toolTypeFindForm.controller';
import { openStockRoomFindForm } from '../../common/stockRoomFindForm/stockRoomFindForm.controller';
import { openConsumableInventoryFindForm } from '../../common/consumableInventoryFindForm/consumableInventoryFindForm.controller';

class ReorderPointController extends CodeMaintenanceController {
    constructor(reorderPointService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope) {
        super('reorderPoint', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);
        this.scope = $scope;
        this.dataService = dataService;
        this.domain = codemaintenancedomain;
        this.reorderPointService = reorderPointService;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.activate();
    }

    activate() {
        this.record = {};
        if (this.userData.gtData) {
            this.record.gtype = this.userData.gtData.gtype;
            this.record.stockRoom = this.userData.gtData.stockRoom;
        }
    }

    getEditAccess() {
        return this.userData.menuAccessMap.GTfrmReorderPoint1156.accessType === 'E' && this.userData.businessUnitObj.buIsMasterBu === 'F';
    }

    openToolTypeFindForm() {
        angular.element('#toolTypeFindFormQuery').modal('show');
        openToolTypeFindForm(this);
    }

    toolTypeFindFormGridClickOK(row) {
        angular.element('#toolTypeFindFormQuery').modal('hide');
        if (row.length > 0) {
            this.record.gtype = row[0].gtype;
        }
    }

    openStockRoomFindForm() {
        angular.element('#stockRoomFindFormQuery').modal('show');
        openStockRoomFindForm(this);
    }

    stockRoomFindFormGridClickOK(row) {
        angular.element('#stockRoomFindFormQuery').modal('hide');
        if (row.length > 0) {
            this.record.stockRoom = row[0].stockRoom;
        }
    }

    openConsumableInventoryFindForm() {
        openConsumableInventoryFindForm(this);
    }

    consumableInventoryFindFormGridClickOK(row) {
        if (row) {
            this.record.itemNumber = row.itemNumber;
        }
    }

    downloadReport() {
        downloadFileFromServer('POST', 'gt/reorderPointReport', this.prepParamsForReport());
    }

    prepParamsForReport() {
        let params = {
            "itemNumber":   this.isNullOrUndefined(this.record.itemNumber) ? "" : this.record.itemNumber,
            "gtype":        this.isNullOrUndefined(this.record.gtype) ? "" : this.record.gtype,
            "stockRoom":    this.isNullOrUndefined(this.record.stockRoom) ? "" : this.record.stockRoom,
            "businessUnit": this.userData.businessUnit
        };
        return params;
    }
}

export default ReorderPointController;
