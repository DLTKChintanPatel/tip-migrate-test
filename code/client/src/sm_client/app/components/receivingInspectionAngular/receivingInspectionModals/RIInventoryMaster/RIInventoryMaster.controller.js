// LINT_TAG E687796F04F63DACE669DFA408C0AD34506222B9406D087FDCFD1D58A9F14B46
'use strict';
import ReceivingInspectionController from '../../receivingInspection.controller';
import GridController, { getGridInstance } from '../../../grid/grid.controller';

let childscope;

class RIInventoryMasterController extends ReceivingInspectionController {
    constructor(RIInventoryMasterService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService) {
        super('RIInventoryMaster', RIInventoryMasterService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.dataService = dataService;
        this.RIInventoryMasterService = RIInventoryMasterService;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.riInventoryListGridContainer = this.enums.RI_INVENTORY_LIST_GRID_CONTAINER;
        childscope = this;
    }

    getAssociatedInventory() {
        const self = this;
        const params = {
            "businessUnit": this.userData.businessUnit,
            "poNumber":     this.domain.currentSelectedRI.poNumber,
            "poLine":       this.domain.currentSelectedRI.lineNumber,
            "poReleaseNum": this.domain.currentSelectedRI.releaseNum,
            "partNumber":   this.domain.currentSelectedRI.partNumber
        };

        let transactList = self.domain.riIdentRec.transactList ? self.domain.riIdentRec.transactList : [];

        params.lotCodeList = transactList.map(transact => transact.lotCode);
        if (!params.lotCodeList) {
            self.parentscope.riInventoryMasterClickOk();
        }

        this.riInventoryListGridConfig = this.getRiInventoryListGridConfig();

        this.dataService.getAssociatedInventories(params)
            .then(data => {
                if (data.data.message || (data.data.inventoryList && data.data.inventoryList.length === 0)) {
                    self.parentscope.riInventoryMasterClickOk();
                }
                self.riInventoryListGridData = data.data.inventoryList;
            });
    }

    getRiInventoryListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.RIInventoryMasterService.getRiInventoryGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.selection.mode = 'multiple';
        return gridConfig;
    }

    clickOK() {
        let dataGrid = getGridInstance(this.riInventoryListGridContainer);
        this.parentscope.riInventoryMasterClickOk(dataGrid.getSelectedRowsData());
    }

    clickCancel() {
        this.parentscope[this.cancelfunction]();
    }
}

export function openRIInventoryMasterModal() {
    angular.element('#riinventorymastermodal').modal('show');
    childscope.getAssociatedInventory();
}

export default RIInventoryMasterController;
