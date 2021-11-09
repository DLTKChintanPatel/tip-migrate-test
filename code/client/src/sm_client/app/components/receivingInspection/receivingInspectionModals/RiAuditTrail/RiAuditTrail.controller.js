// LINT_TAG DCB10C3BBAB306B3AB976885093DB13DCD47E1B70C3D511ED7BE218945DDBF4
'use strict';
import $log from 'hlog';
import ReceivingInspectionController from '../../receivingInspection.controller';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../../grid/grid.controller';

let childScope;

class RiAuditTrailController extends ReceivingInspectionController {
    constructor(RiAuditTrailService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService) {
        super("RiAuditTrail", RiAuditTrailService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.RiAuditTrailService = RiAuditTrailService;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;
        childScope = this;
        this.modalParams = null;
        this.auditTrailModalEnabled = false;
        this.riIdentAuditGridContainer = this.enums.RI_IDENT_AUDIT_GRID_CONTAINER;
        this.riIdentAuditGenericName = this.enums.RI_IDENT_AUDIT_GENERIC_NAME;
        this.riIdentAuditGridData = [];
        this.riIdentAuditGridConfig = this.getRiIdentAuditGridConfig(this);
        this.riTransactAuditGridContainer = this.enums.RI_TRANSACT_AUDIT_GRID_CONTAINER;
        this.riTransactAuditGenericName = this.enums.RI_TRANSACT_AUDIT_GENERIC_NAME;
        this.riTransactAuditGridData = [];
        this.riTransactAuditGridConfig = this.getRiTransactAuditGridConfig(this);
    }

    disableModal() {
        this.auditTrailModalEnabled = false;
    }

    viewAuditTrail() {
        this.auditTrailModalEnabled = true;
        let params = {
            "risn":         this.modalParams.risn,
            "businessUnit": this.modalParams.businessUnit
        };
        this.RiAuditTrailService.getRiRecordAuditList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.riIdentAuditGridData = data.auditList;
                for (let item of this.riIdentAuditGridData) {
                    item.dateModified = item.dateModified ? this.frmtDateDetailedToDate(item.dateModified) : null;
                }
                let params1 = {
                    "receiverNum":  this.modalParams.receiverNum,
                    "businessUnit": this.modalParams.businessUnit
                };
                this.RiAuditTrailService.getRiTransactHistList(params1).then(data1 => {
                    if (data1.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.riTransactAuditGridData = data1.histList;
                        angular.element('#riAuditTrailModal').modal('show');
                        setTimeout(function () {
                            getGridInstance(this.riIdentAuditGridContainer).refresh();
                            getGridInstance(this.riIdentAuditGridContainer).repaint();
                            getGridInstance(this.riTransactAuditGridContainer).refresh();
                            getGridInstance(this.riTransactAuditGridContainer).repaint();
                        }, 300);
                    }
                });
            }
        });
    }

    getRiIdentAuditGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.RiAuditTrailService.getRiIdentAuditTrailListGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.allowColumnReordering = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.grouping = {
            "autoExpandAll": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 250;
        gridConfig.width = "100%";
        //gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(this.riIdentAuditGridContainer);
            let selectedRows = dataGrid.getSelectedRowsData();
            if (!selectedRows || selectedRows.length == 0) {
                dataGrid.selectRows(this.riIdentAuditGridData[0], false);
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.riIdentAuditGridContainer, this.riIdentAuditGenericName );
        gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e,
            self,
            self.riIdentAuditGridContainer,
            self.riIdentAuditGenericName,
            self.gridConfigList,
            self.vari[0]);

        return gridConfig;
    }

    getRiTransactAuditGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.RiAuditTrailService.getRiTransactAuditTrailListGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.allowColumnReordering = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.grouping = {
            "autoExpandAll": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 250;
        gridConfig.width = "100%";
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(this.riTransactAuditGridContainer);
            let selectedRows = dataGrid.getSelectedRowsData();
            if (!selectedRows || selectedRows.length == 0) {
                dataGrid.selectRows(this.riTransactAuditGridData[0], false);
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.riTransactAuditGridContainer, this.riTransactAuditGenericName );
        gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e,
            this,
            this.riTransactAuditGridContainer,
            this.riTransactAuditGenericName,
            this.gridConfigList,
            this.vari[0]);

        return gridConfig;
    }
}

export function openRiAuditTrailModal(params) {
    childScope.modalParams = params;
    childScope.viewAuditTrail();
}

export default RiAuditTrailController;
