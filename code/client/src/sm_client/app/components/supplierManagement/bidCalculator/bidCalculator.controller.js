// LINT_TAG C2F863511A32A32BBF6F5AABF55B88AC26D2D9A476F83641CEA815564C1B58BA
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import ComponentController from '../../components.controller';
import { getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
class BidCalculatorController extends ComponentController {
    constructor(dataService, bidCalculatorService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout) {
        super('bidCalculator', dataService, $state, $q, $scope);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.bidCalculatorService = bidCalculatorService;
        this.activate();
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.isBidCalcViewOnly = false;
        this.partNumber = "";
        this.partNumberDescription = "";
        this.commodityCode = "";
        this.supplierList = [];
        this.supplierBidsAndData = [];
        this.gridContainer = 'gridContainer';
        this.supplierBidsGenericName = this.enums.SUPPLIER_BID_CALCULATOR_GENERIC_NAME;
        let self = this;
        if (this.vari) {
            this.gridConfig = this.listGridConfig(this.vari);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.gridConfig = self.listGridConfig(self.vari);
            });
        }
        this.gridcanedit = true;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
            self.gridConfig = self.listGridConfig(self.vari);
        });
        this.applyMenuItemAccess();
        this.query = '';
    }

    activate() {
        super.activate();
    }

    listGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.bidCalculatorService.getGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['editing'] = { "mode": 'cell' };

        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit'
        };

        gridConfig['onEditorPreparing'] = (e) => {
            if (angular.isArray(e.row.data.siteCodeList)) {
                if (e.parentType === 'dataRow' && e.dataField === 'siteCode' && e.row.data.siteCodeList.length > 1) {
                    e.editorElement.dxSelectBox({
                        "dataSource":     e.row.data.siteCodeList,
                        "value":          e.value,
                        // valueExpr: 'id',
                        "valueExpr":      'name',
                        "displayExpr":    'name',
                        "onValueChanged": function (ea) {
                            e.setValue(ea.value);
                        }
                    });
                    e.cancel = true;
                }
            }
        };

        gridConfig['onRowInserted'] = (e) => {
            $log.info(e);
        };

        gridConfig['onRowPrepared'] = (e) => {
            $log.info(e);
            let rowIndex = e.rowIndex;
            let grid = e.component;
            if (e.rowType === 'data' && e.data.supplierId && this.query !== e.data.supplierId) {
                this.query = e.data.supplierId;
                let params = this.getParamBase();
                params.supplierId = e.data.supplierId;
                this.bidCalculatorService.getSupplierData(params)
                    .then(data => {
                        grid.cellValue(rowIndex, 'supplierName', data.supplierName);
                        grid.cellValue(rowIndex, 'ratingType', data.ratingType);
                        if (data.siteRating && data.siteRating.length > 0) {
                            if (data.siteRating[0].certified) {
                                grid.cellValue(rowIndex, 'certified', data.siteRating[0].certified == true ? 'T' : 'F');
                            }
                            grid.cellValue(rowIndex, 'costFactor', data.siteRating[0].costFactor);
                            grid.cellValue(rowIndex, 'rating', data.siteRating[0].rating);
                            grid.cellValue(rowIndex, 'siteCode', data.siteRating[0].siteCode);
                        }
                        grid.saveEditData();
                    });
            }
        };

        gridConfig['rowUpdating'] = (e) => {
            if (e.oldData.supplierId != e.newData.supplierId && e.newData.supplierId.length > 0) {
                //TODO remove from old from this.supplierList
                // add new supplierId to this.supplierList
                // can they change the supplier Id? NO, not once siteCode has been selected.

                var sup = { "id": e.newData.supplierId, "siteCode": null };
                var supData = getSupplierInfo(sup);
                //Bind data to row.
            }
            if (e.oldData.siteCode != e.newData.siteCode) {
                // update supplierList
                sup = { "id": e.newData.supplierId, "siteCode": e.newData.siteCode };
                supData = getSupplierInfo(sup);
            }
            if (e.oldData.bidPrice != e.newData.bidPrice) {
                //Do the calculations.s
            }
            e.cancel;
        };
        gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.supplierBidsGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.supplierBidsGenericName, this.gridConfigList, this.vari[0]);

        return gridConfig;
    }

    loadSupplierList() {
        if (this.partNumber && this.partNumber.length > 1) {
            this.getSupplierInfo(this.supplierList);
        }
    }

    getSupplierInfo(suppliers) {
        let params = this.getParamBase();
        params.supplierList = suppliers;
        this.bidCalculatorService.getSupplierData(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                }
                this.supplierBidsAndData = data.amTypes;
                $log.info('RESULTS: ', this.supplierBidsAndData);
            });
    }

    loadPartNumber() {
        openPartNumberFindForm(this, false);
    }

    partNumberFindFormGridClickOK(selectedData) {
        this.partNumber = selectedData[0].partNumber;
        this.partNumberDescription = selectedData[0].partDesc;
        this.commodityCode = selectedData[0].commRefNum;
        if (this.supplierList.length > 0) {
            this.loadSupplierList();
        }
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if (this.userData.restrictSupplier && this.userData.menuAccessMap.SRfrmSRBidCalc3.accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    /**Set scrren in view only mode */
    setScreenViewOnly() {
        this.isBidCalcViewOnly = true;
        this.gridcanedit = false;
    }

    clearGrid() {
        this.supplierBidsAndData = {};
    }

    getParamBase() {
        return {
            "loginId":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "partNumber":         this.partNumber,
            "masterBusinessUnit": this.userData.masterBusinessUnit
        };
    }
}

export default BidCalculatorController;
