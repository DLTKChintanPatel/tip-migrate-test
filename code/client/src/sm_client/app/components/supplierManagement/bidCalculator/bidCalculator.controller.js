// LINT_TAG 71D7C6C89F03F1D6F3DA9D4822A06FD292A8B3B991E8A84350C081340DF54147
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
                //let rowIndex = e.row.dataIndex;
                // if (e.parentType === 'dataRow' && e.dataField === 'siteCode' && e.row.data.siteCodeList.length > 1) {
                //     e.editorElement.dxSelectBox({
                //         "dataSource":     e.row.data.siteCodeList,
                //         "value":          e.value,
                //         // valueExpr: 'id',
                //         "valueExpr":      'siteCode',
                //         "displayExpr":    'siteCode',
                //         "onValueChanged": function (ea) {
                //             e.setValue(ea.value);
                //             angular.forEach(e.row.data.siteCodeList, function (value, key) {
                //                 if (value.siteCode === ea.value) {
                //                     e.row.data.costFactor = value.costFactor;
                //                     e.row.data.rating = value.rating;
                //                     e.row.data.certified = value.certified;

                //                     grid.cellValue(rowIndex, 'costFactor', value.costFactor);
                //                     grid.cellValue(rowIndex, 'rating', value.rating);
                //                     grid.cellValue(rowIndex, 'certified', value.certified);
                //                 }
                //             });
                //         }
                //     });
                //     e.cancel = true;
                // }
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
                            e.row.data.siteCodeList = data.siteList;
                            e.row.data.siteRatingList = data.siteRating;
                            self.siteCodeList = data.siteList;
                            grid.cellValue(rowIndex, 'supplierName', data.supplierName);
                            //grid.cellValue(rowIndex, 'siteCode', "");
                            grid.cellValue(rowIndex, 'ratingType', data.ratingType);

                            if (data.siteList.length == 1) {
                                grid.cellValue(rowIndex, 'siteCode', data.siteList[0].siteCode);
                                // grid.cellValue(rowIndex, 'costFactor', value.costFactor);
                                // grid.cellValue(rowIndex, 'rating', value.rating);
                            }
                            // setTimeout(() => {
                            //     if (e.row.data.siteCodeList && e.row.data.siteCodeList.length > 1) {
                            //         e.editorElement.dxSelectBox({
                            //             "dataSource":     e.row.data.siteCodeList,
                            //             "value":          "",
                            //             // valueExpr: 'id',
                            //             "valueExpr":      'siteCode',
                            //             "displayExpr":    'siteCode',
                            //             "onValueChanged": function (ea) {
                            //                 e.setValue(ea.value);
                            //                 angular.forEach(e.row.data.siteCodeList, function (value, key) {
                            //                     if (value.siteCode === ea.value) {
                            //                         e.row.data.costFactor = value.costFactor;
                            //                         e.row.data.rating = value.rating;
                            //                         grid.cellValue(rowIndex, 'costFactor', value.costFactor);
                            //                         grid.cellValue(rowIndex, 'rating', value.rating);
                            //                     }
                            //                 });
                            //             }
                            //         });
                            //     }
                            //     if (e.row.data.siteCodeList && e.row.data.siteCodeList.length == 1) {
                            //         grid.cellValue(rowIndex, 'costFactor', e.row.data.siteCodeList[0].costFactor);
                            //         grid.cellValue(rowIndex, 'rating', e.row.data.siteCodeList[0].rating);
                            //         e.editorElement.dxSelectBox({
                            //             "value":        "",
                            //             // valueExpr: 'id',
                            //             "valueExpr":    'siteCode',
                            //             "displayExpr":  'siteCode',
                            //             "allowEditing": false,
                            //             "cssClass":     'readonly'
                            //         });
                            //     }
                            // }, 500);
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

            if (e.row && e.row.data && e.dataField == "siteCode" ) {
                let rowIndex = e.row.dataIndex;
                e.editorOptions.onValueChanged = function (args) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.siteCode = args.value;
                    grid.cellValue(rowIndex, 'siteCode', args.value);
                    angular.forEach(e.row.data.siteRatingList, function (value, key) {
                        if (value.siteCode === args.value) {
                            e.row.data.costFactor = value.costFactor;
                            e.row.data.rating = value.rating;
                        } else {
                            e.row.data.costFactor = 0;
                            e.row.data.rating = "";
                        }
                    });
                    if (e.row.data.siteRatingList.length == 0) {
                        e.row.data.ratingType = "NOT FOUND";
                        e.row.data.costFactor = 0;
                        e.row.data.rating = "";
                        grid.cellValue(rowIndex, 'costFactor', 0);
                        grid.cellValue(rowIndex, 'rating', "");
                    }
                };
            }
        };

        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);
            if (e && e.data && e.data.businessUnit) {
                //nothing
            } else {
                e.data.businessUnit = self.userData.businessUnit;
                e.component.saveEditData();
                e.component.clearSelection();
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData && e.selectedRowsData[0] && e.selectedRowsData[0].siteCodeList) {
                self.siteCodeList = e.selectedRowsData[0].siteCodeList;
            } else {
                self.siteCodeList = [];
            }
        };

        gridConfig['onCellClick'] = ( e ) => {
            $log.info( 'onCellClick', e );
            e.component.selectRowsByIndexes( e.rowIndex );
        };

        gridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
        };

        gridConfig['rowUpdating'] = (e) => {
            $log.info('rowUpdating', e);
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
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.supplierId,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                }
                            });
                        let template = "";
                        template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridSupplierFindForm(${options.rowIndex})">`;
                        template += `</i>`;
                        cellElement.append(self.$compile(template)(self.scope));
                    };
                }
                if ( col.dataField === 'siteCode' ) {
                    self.siteCodeList.push({ "siteCode": '' });
                    col.lookup = {
                        "dataSource": function (options) {
                            if (options.data && options.data.siteCodeList) {
                                var dataSourceConfiguration = {
                                    "store": options.data.siteCodeList
                                };
                                return dataSourceConfiguration;
                            }
                        },
                        "valueExpr":   'siteCode',
                        "displayExpr": 'siteCode'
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
        //let gridInst = getGridInstance(this.gridContainer);
        if (row && row.supplierNumber) {
            this.currentSelectedKeyData.supplierId = row.supplierNumber;
            let params = this.getParamBase();
            params.supplierId = row.supplierNumber;
            this.bidCalculatorService.getSupplierData(params)
                .then(data => {
                    this.currentSelectedKeyData.siteCodeList = data.siteList;
                    this.currentSelectedKeyData.siteRatingList = data.siteRating;
                    this.currentSelectedKeyData.supplierName = data.supplierName;
                    this.currentSelectedKeyData.ratingType = data.ratingType;
                    if (data.siteList.length == 1) {
                        this.currentSelectedKeyData.siteCode = data.siteList[0].siteCode;
                    }
                });
        }
    }
}

export default BidCalculatorController;
