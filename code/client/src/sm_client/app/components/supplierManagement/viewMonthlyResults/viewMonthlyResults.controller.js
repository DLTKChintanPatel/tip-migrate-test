// LINT_TAG 5A6F245C7FC5D5B0AF858E631E00553374695395B7F131714D539F640F66B6F2
'use strict';
import $log from 'hlog';
import SupplierManagementController from '../supplierManagement.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, gridGetSelectedRowsDataAll, getGridInstance } from '../../grid/grid.controller';

class ViewMonthlyResultsController extends SupplierManagementController {
    constructor(viewMonthlyResultsService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout) {
        super('viewMonthlyResults', dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.parent = SupplierManagementController;
        this.service = viewMonthlyResultsService;
        this.vari = this.dataService.returnLanguage();
        this.scope = $scope;
        this.currentShipmentIndex = 0;
        this.purchaseData = this.service.purchaseData;

        this.gridViewDataGrid = this.service.gridViewDataGrid;

        if (!this.userData.menuAccessMap.SRfrmViewMonthly3) {
            this.userCanEdit = false;
            this.warningMessage = "You are not authorized to access View Monthly Results";
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.userData.menuAccessMap.SRfrmViewMonthly3.accessType == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        $log.info("SRfrmViewMonthly3: " + this.userData.menuAccessMap.SRfrmViewMonthly3.accessType);

        if (this.userData.restrictSupplier) {
            this.userCanEdit = false;
        }
        let self = this;
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
    }

    selectPOLine(rowData) {
        this.service.resultsFilters.supplierHeader = rowData.supplier;
        this.service.resultsFilters.supplierNameHeader = rowData.supplierName;
        //this.service.resultsFilters.businessUnitHeader = rowData.businessUnit;
        $log.info('rowData', rowData);
        this.service.getSelectedSupplierMonthlyResults(rowData.supplier);
    }
    moveToFirst() {
        this.service.supplierIndex = 0;
        this.service.currentlySelectedSupplierRow = this.service.sortedFilteredSupplierList[this.service.supplierIndex];
        this.selectPOLine(this.service.sortedFilteredSupplierList[this.service.supplierIndex]);
        this.scope.$broadcast('SELECTED_SUPPLIER_CHANGED');
    }
    movePrev() {
        if (this.service.supplierIndex > 0) {
            this.service.supplierIndex--;
            this.service.currentlySelectedSupplierRow = this.service.sortedFilteredSupplierList[this.service.supplierIndex];
            this.selectPOLine(this.service.sortedFilteredSupplierList[this.service.supplierIndex]);
            this.scope.$broadcast('SELECTED_SUPPLIER_CHANGED');
        }
    }
    moveNext() {
        if (this.service.supplierIndex < this.service.sortedFilteredSupplierList.length - 1) {
            this.service.supplierIndex++;
            this.service.currentlySelectedSupplierRow = this.service.sortedFilteredSupplierList[this.service.supplierIndex];
            this.selectPOLine(this.service.sortedFilteredSupplierList[this.service.supplierIndex]);
            this.scope.$broadcast('SELECTED_SUPPLIER_CHANGED');
        }
    }
    moveToLast() {
        if (this.service.sortedFilteredSupplierList.length - 1 > 0) {
            this.service.supplierIndex = this.service.sortedFilteredSupplierList.length - 1;
            this.service.currentlySelectedSupplierRow = this.service.sortedFilteredSupplierList[this.service.supplierIndex];
            this.selectPOLine(this.service.sortedFilteredSupplierList[this.service.supplierIndex]);
            this.scope.$broadcast('SELECTED_SUPPLIER_CHANGED');
        }
    }

    allowPrev() {
        return this.service.sortedFilteredSupplierList && this.service.sortedFilteredSupplierList.length > 1 &&  this.service.supplierIndex > 0;
    }

    allowNext() {
        return this.service.sortedFilteredSupplierList && this.service.sortedFilteredSupplierList.length > 1 &&  this.service.supplierIndex < this.service.sortedFilteredSupplierList.length - 1;
    }
}

export default ViewMonthlyResultsController;
