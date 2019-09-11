// LINT_TAG 8A39D88C6E8848E225BC181DA796570CDECDA0C2EC83901CBD26544A34D33CA9
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import ComponentController from '../../components.controller';
import { getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';

class BidCalculatorController extends ComponentController {
    constructor(dataService, bidCalculatorService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, $compile) {
        super('bidCalculator', dataService, $state, $q, $scope);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.bidCalculatorService = bidCalculatorService;
        this.$compile = $compile;
        this.activate();
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.siteCodeList = [];
        this.isBidCalcViewOnly = false;
        this.partNumber = "";
        this.partNumberDescription = "";
        this.scope = $scope;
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
        var self = this;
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
            let grid = e.component;
            if (e.row && e.row.data && e.row.data.siteCodeList && angular.isArray(e.row.data.siteCodeList)) {
                let rowIndex = e.row.dataIndex;
                if (e.parentType === 'dataRow' && e.dataField === 'siteCode' && e.row.data.siteCodeList.length > 1) {
                    e.editorElement.dxSelectBox({
                        "dataSource":     e.row.data.siteCodeList,
                        "value":          e.value,
                        // valueExpr: 'id',
                        "valueExpr":      'siteCode',
                        "displayExpr":    'siteCode',
                        "onValueChanged": function (ea) {
                            e.setValue(ea.value);
                            angular.forEach(e.row.data.siteCodeList, function (value, key) {
                                if (value.siteCode === ea.value) {
                                    e.row.data.costFactor = value.costFactor;
                                    e.row.data.rating = value.rating;
                                    e.row.data.certified = value.certified;

                                    grid.cellValue(rowIndex, 'costFactor', value.costFactor);
                                    grid.cellValue(rowIndex, 'rating', value.rating);
                                    grid.cellValue(rowIndex, 'certified', value.certified);
                                }
                            });
                        }
                    });
                    e.cancel = true;
                }
            }
            // if ( e.dataField == "siteCode" ) {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info( 'onValueChanged', args );
            //         e.row.data.siteCode = args.value;
            //         angular.forEach(e.row.data.siteCodeList, function (value, key) {
            //             if (value.siteCode === args.value) {
            //                 e.row.data.costFactor = value.costFactor;
            //                 e.row.data.rating = value.rating;
            //             }
            //         });
            //     };
            // }

            if (e.row && e.row.data && e.dataField == "supplierId" ) {
                let rowIndex = e.row.dataIndex;
                if (rowIndex == undefined) {
                    rowIndex = e.row.rowIndex;
                }
                e.editorOptions.onValueChanged = function (args) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.supplierId = args.value;
                    self.query = e.row.data.supplierId;
                    let params = self.getParamBase();
                    params.supplierId = e.row.data.supplierId;
                    self.bidCalculatorService.getSupplierData(params)
                        .then(data => {
                            e.row.data.siteCodeList = data.siteRating;
                            grid.cellValue(rowIndex, 'supplierName', data.supplierName);
                            grid.cellValue(rowIndex, 'siteCode', "");
                            grid.cellValue(rowIndex, 'ratingType', data.ratingType);
                            setTimeout(() => {
                                if (e.row.data.siteCodeList && e.row.data.siteCodeList.length > 1) {
                                    e.editorElement.dxSelectBox({
                                        "dataSource":     e.row.data.siteCodeList,
                                        "value":          "",
                                        // valueExpr: 'id',
                                        "valueExpr":      'siteCode',
                                        "displayExpr":    'siteCode',
                                        "onValueChanged": function (ea) {
                                            e.setValue(ea.value);
                                            angular.forEach(e.row.data.siteCodeList, function (value, key) {
                                                if (value.siteCode === ea.value) {
                                                    e.row.data.costFactor = value.costFactor;
                                                    e.row.data.rating = value.rating;
                                                    grid.cellValue(rowIndex, 'costFactor', value.costFactor);
                                                    grid.cellValue(rowIndex, 'rating', value.rating);
                                                }
                                            });
                                        }
                                    });
                                }
                                if (e.row.data.siteCodeList && e.row.data.siteCodeList.length == 1) {
                                    grid.cellValue(rowIndex, 'costFactor', e.row.data.siteCodeList[0].costFactor);
                                    grid.cellValue(rowIndex, 'rating', e.row.data.siteCodeList[0].rating);
                                    e.editorElement.dxSelectBox({
                                        "value":        "",
                                        // valueExpr: 'id',
                                        "valueExpr":    'siteCode',
                                        "displayExpr":  'siteCode',
                                        "allowEditing": false,
                                        "cssClass":     'readonly'
                                    });
                                }
                            }, 500);
                        });
                };
            }
            if (e.row && e.row.data && e.dataField == "bidPrice" ) {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.bidPrice = args.value;
                    //calculate relative cost and adjusted cost
                    // e.row.data.relativeCost = (e.row.data.costFactor * args.value).toFixed(2);
                    // e.row.data.adjustedCost = (e.row.data.costFactor * args.value).toFixed(2);
                };
            }
        };

        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);
            if (e && e.data && e.data.businessUnit) {
                //nothing
            } else {
                e.data.partNumber = self.partNumber;
                e.data.businessUnit = self.userData.businessUnit;
                e.component.saveEditData();
                e.component.clearSelection();
                //e.component.repaint();
                //e.component.refresh();
            }
        };

        gridConfig['initNewRow'] = (e) => {
            $log.info('initNewRow', e);
        };

        gridConfig['rowInserting'] = (e) => {
            $log.info('rowInserting', e);
        };

        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
        };

        gridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
            // let rowIndex = e.rowIndex;
            // let grid = e.component;
            // if (e.rowType === 'data' && e.data.supplierId && this.query !== e.data.supplierId) {
            //     this.query = e.data.supplierId;
            //     let params = this.getParamBase();
            //     params.supplierId = e.data.supplierId;
            //     this.bidCalculatorService.getSupplierData(params)
            //         .then(data => {
            //             e.data.siteCodeList = data.siteRating;
            //             grid.cellValue(rowIndex, 'supplierName', data.supplierName);
            //             grid.cellValue(rowIndex, 'ratingType', data.ratingType);
            //             // if (data.siteRating && data.siteRating.length > 0) {
            //             //     if (data.siteRating[0].certified) {
            //             //         grid.cellValue(rowIndex, 'certified', data.siteRating[0].certified == true ? 'T' : 'F');
            //             //     }
            //             //     grid.cellValue(rowIndex, 'costFactor', data.siteRating[0].costFactor);
            //             //     grid.cellValue(rowIndex, 'rating', data.siteRating[0].rating);
            //             //     grid.cellValue(rowIndex, 'siteCode', data.siteRating[0].siteCode);
            //             //}
            //             grid.saveEditData();
            //         });
            // }
        };

        gridConfig['rowUpdating'] = (e) => {
            $log.info('rowUpdating', e);
            // if (e.oldData.supplierId != e.newData.supplierId && e.newData.supplierId.length > 0) {
            //     //TODO remove from old from this.supplierList
            //     // add new supplierId to this.supplierList
            //     // can they change the supplier Id? NO, not once siteCode has been selected.

            //     var sup = { "id": e.newData.supplierId, "siteCode": null };
            //     var supData = getSupplierInfo(sup);
            //     //Bind data to row.
            // }
            // if (e.oldData.siteCode != e.newData.siteCode) {
            //     // update supplierList
            //     sup = { "id": e.newData.supplierId, "siteCode": e.newData.siteCode };
            //     supData = getSupplierInfo(sup);
            // }
            // if (e.oldData.bidPrice != e.newData.bidPrice) {
            //     //Do the calculations.s
            // }
            // e.cancel;
        };
        gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.supplierBidsGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.supplierBidsGenericName, this.gridConfigList, this.vari[0]);

        //let superCustomizeColumns = this.gridConfig.customizeColumns;
        gridConfig['customizeColumns'] = (columns, refreshColumnOnly) => {
            //superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'supplierId') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.supplierId) {
                            container.append(`${options.data.supplierId} `);
                        } else {
                            container.append(`${""} `);
                        }
                        container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openGridSupplierFindForm(${options.rowIndex})"></i>`)(self.scope));
                    };
                }
            });
        };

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

    openGridSupplierFindForm(index) {
        //this.findForm = null;
        let data = this.supplierBidsAndData[index];
        this.currentSelectedKeyData = data;
        openSupplierFindForm(this);
        angular.element( '#supplierQuery' ).modal( 'show' );
    }

    supplierFindFormGridClickOK(row) {
        if (row && row.supplierNumber) {
            this.currentSelectedKeyData.supplierId = row.supplierNumber;
        }
    }
}

export default BidCalculatorController;
