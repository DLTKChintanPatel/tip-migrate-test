// LINT_TAG 3EE7E76715839A3F2B15660B4D19ACF27F6CB4F06D706FE415AC8EE3B82A5C95
'use strict';
import $log from 'hlog';
import ReceivingInspectionController from './../../receivingInspection.controller';
import GridController from '../../..//grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring, gridGetRowIndexByKey, gridDeleteRow } from '../../../grid/grid.controller';

var rias;
class RIAssociatedSubTierSuppliersListingController extends ReceivingInspectionController {
    constructor(RIAssociatedSubTierSuppliersListingService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService) {
        super("riAssociatedSubTier", receivingInspectionService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.RIAssociatedSubTierSuppliersListingService = RIAssociatedSubTierSuppliersListingService;
        this.receivingInspectionService = receivingInspectionService;
        this.associatedSubTierSuppliersGridContainer = this.enums.ASSOCIATED_SUB_TIER_SUPPLIERS_GRID_CONTAINER;
        this.associatedSubTierSuppliersGridGenericName = this.enums.ASSOCIATED_SUB_TIER_SUPPLIERS_GRID_GENERIC_NAME;
        rias = this;
        this.assocaitedSubTierSuppliersGridConfig = this.getAssociatedSubTierSupplierGridConfig(this);
    }

    clickOK() {
        angular.element('#selectassociatedsubtiersupplier').modal('hide');
        this.domain.currentSelectedAssociatedSubTierSuppliers = getGridInstance(this.associatedSubTierSuppliersGridContainer).getSelectedRowsData();
        this.parentscope[this.okfunction]();
    }

    clickCancel() {
        angular.element('#selectassociatedsubtiersupplier').modal('hide');
        this.parentscope[this.cancelfunction]();
    }

    loadAssociatedSubTierSuppliersData() {

    }

    getAssociatedSubTierSupplierGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = self.getAssociatedSubTierSuppliersGridColumns(self);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['export'] = {
            "enabled": true
        };
        gridConfig['scrolling'] = {
            "mode": 'virtual'
        };
        gridConfig['height'] = 500;
        gridConfig['bindingOptions'] = {
            "dataSource": 'vm.results'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.associatedSubTierSuppliersGridContainer);
            if (this.isFirstTime) {
                dataGrid.selectRowsByIndexes(this.domain.associatedSubtiersIndices);
                this.isFirstTime = false;
            }
            // let selectedRowsData = dataGrid.getSelectedRowsData();
            // for (var i = 0; i < this.domain.riAssociatedSubTierSuppliersGridData.length; i++) {
            //     let findIndex = selectedRowsData.findIndex(record => record.supplierNumber === this.domain.riAssociatedSubTierSuppliersGridData[i].supplierNumber);

            //     if (findIndex == -1) {
            //         this.domain.riAssociatedSubTierSuppliersGridData[i].associatedToReceipt = false;
            //     } else {
            //         this.domain.riAssociatedSubTierSuppliersGridData[i].associatedToReceipt = true;
            //     }
            // }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            let dataGrid = getGridInstance(self.associatedSubTierSuppliersGridContainer);
            if (e.currentSelectedRowKeys.length > 0) {
                let valueChanged = false;
                e.currentSelectedRowKeys.forEach(record => {
                    let index = this.domain.riAssociatedSubTierSuppliersGridData.findIndex(row => row.supplierNumber === record.supplierNumber);
                    if (index != -1) {
                        if (!this.domain.riAssociatedSubTierSuppliersGridData[index].associatedToReceipt) {
                            this.domain.riAssociatedSubTierSuppliersGridData[index].associatedToReceipt = true;
                        }
                    }
                });
            }
            if (e.currentDeselectedRowKeys.length > 0) {
                let valueChanged = false;
                e.currentDeselectedRowKeys.forEach(record => {
                    let index = this.domain.riAssociatedSubTierSuppliersGridData.findIndex(row => row.supplierNumber === record.supplierNumber);
                    if (index != -1) {
                        if (this.domain.riAssociatedSubTierSuppliersGridData[index].associatedToReceipt) {
                            this.domain.riAssociatedSubTierSuppliersGridData[index].associatedToReceipt = false;
                        }
                    }
                });
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onSelectionChanged', e);
        };
        return gridConfig;
    }

    updateValues(e) {
        if (e.currentSelectedRowKeys.length > 0) {
            e.currentSelectedRowKeys.forEach(record => {
                let index = this.domain.riAssociatedSubTierSuppliersGridData.findIndex(row => row.supplierNumber === record.supplierNumber);
                if (index != -1) {
                    this.domain.riAssociatedSubTierSuppliersGridData[index].associatedToReceipt = true;
                }
            });
        }
        if (e.currentDeselectedRowKeys.length > 0) {
            e.currentDeselectedRowKeys.forEach(record => {
                let index = this.domain.riAssociatedSubTierSuppliersGridData.findIndex(row => row.supplierNumber === record.supplierNumber);
                if (index != -1) {
                    this.domain.riAssociatedSubTierSuppliersGridData[index].associatedToReceipt = false;
                }
            });
        }
    }

    getAssociatedSubTierSuppliersGridColumns(self) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'associatedToReceipt',
                "dataType":     "boolean",
                "allowEditing": true,
                "caption":      self.vari[0].ASSOCIATED_TO_RECEIPT
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "cssClass":  'readonly',
                "caption":   self.vari[0].SUPPLIER_NAME
            },
            {
                "alignment":    'center',
                "dataField":    'tier',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      self.vari[0].TIER
            },
            {
                "alignment": 'center',
                "dataField": 'supplierNumber',
                "cssClass":  'readonly',
                "caption":   self.vari[0].SUPPLIER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'supplierStatus',
                "cssClass":  'readonly',
                "caption":   self.vari[0].SM_SUPPLIER_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'mrpstatus',
                "cssClass":  'readonly',
                "caption":   self.vari[0].SM_MRP_STATUS
            },
        ];
        return columns;
    }
}

export function openRIAssociatedSubTierSuppliersListingModal() {
    angular.element('#selectassociatedsubtiersupplier').modal('show');
    rias.isFirstTime = true;
    rias.loadAssociatedSubTierSuppliersData();
}

export default RIAssociatedSubTierSuppliersListingController;
