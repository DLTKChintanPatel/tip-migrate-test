// LINT_TAG 7C3261205EEAF34C0E551BADDAAE97AD27DC90F5CA59F193BD0ECB489E7F0D88
'use strict';
import ReceivingInspectionController from '../../receivingInspection.controller';
import GridController, { getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';

var childscope;

class riSelectSIController extends ReceivingInspectionController {
    constructor(riSelectSIService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService) {
        super('riSelectSI', riSelectSIService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location = $location;
        this.timeout = $timeout;
        this.$state = $state;
        this.dataService = dataService;
        this.riSelectSIService = riSelectSIService;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.riSelectSIListGridContainer = this.enums.RI_SELECT_SI_LIST_GRID_CONTAINER;
        this.riSelectSIListGenericName = this.enums.RI_SELECT_SI_LIST_GENERIC_NAME;
        childscope = this;
    }

    selectSI() {
        const self = this;
        const params = {
            "businessUnit": this.userData.businessUnit,
            "poNumber":     this.domain.currentSelectedRI.poNumber,
            "lineNumber":   this.domain.currentSelectedRI.lineNumber,
            "releaseNum":   this.domain.currentSelectedRI.releaseNum,
            // "partNumber":   this.domain.currentSelectedRI.partNumber
        };

        if (!this.riSelectSIListGridConfig) {
            this.riSelectSIListGridConfig = this.getRiSelectSIListGridConfig();
        }

        this.selectedRow = null;

        this.dataService.getSiRecordsByPOWithRemainingQty(params)
            .then(data => {
                if (data.data.message || !data.data.siRecordList || data.data.siRecordList.length === 0) {
                    self.parentscope.riSelectSIClickCancel();
                } else {
                    angular.element('#riselectsimodal').modal('show');
                    self.riSelectSIListGridData = data.data.siRecordList;
                    this.timeout(() => {
                        getGridInstance(this.riSelectSIListGridContainer).refresh();
                    }, 0);
                }
            });
    }

    getRiSelectSIListGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.riSelectSIService.getRiSelectSIGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.selection.mode = 'single';
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady( e, true );
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                self.selectedRelationIndex = 0;
                self.timeout(() => {
                    self.selectedReceiverNum = e.component.getSelectedRowsData()[0] ? e.component.getSelectedRowsData()[0].receiverNum : null;
                }, 0);
            }
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            self.selectedReceiverNum = e.selectedRowsData[0] ? e.selectedRowsData[0].receiverNum : null;
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.isSelected) {
                if (gridDoubleClick(e)) {
                    self.clickOK();
                }
            }
        };
        return gridConfig;
    }

    clickOK() {
        let dataGrid = getGridInstance(this.riSelectSIListGridContainer);
        let row = dataGrid.getSelectedRowsData()[0];
        angular.element('#riselectsimodal').modal('hide');
        if (row) {
            if (row.srcRmainQtyAcpt >= this.domain.currentSelectedRI.lotQty) {
                this.parentscope[this.okfunction](row);
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('RECEIVER_QUANTITY_GREATER_THAN_SI_QUANTITY'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.parentscope[this.okfunction](row);
                    } else {
                        this.parentscope[this.cancelfunction]();
                    }
                });
            }
        } else {
            this.parentscope[this.cancelfunction]();
        }
    }

    clickCancel() {
        this.parentscope[this.cancelfunction]();
    }
}

export function openRiSelectSIModal() {
    childscope.selectSI();
}

export default riSelectSIController;
