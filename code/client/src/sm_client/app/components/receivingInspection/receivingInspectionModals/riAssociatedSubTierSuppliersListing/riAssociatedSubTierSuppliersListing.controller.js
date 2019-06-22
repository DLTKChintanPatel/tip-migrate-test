// LINT_TAG 674D4A1E93C42138DC45E574A50019CB790CF97219845F87E3E55911F1B3C4C9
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
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.associatedSubTierSuppliersGridContainer);
            getGridInstance(self.associatedSubTierSuppliersGridContainer).option( 'selection.mode', 'multiple' );
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        };
        return gridConfig;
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
    rias.loadAssociatedSubTierSuppliersData();
}

export default RIAssociatedSubTierSuppliersListingController;
