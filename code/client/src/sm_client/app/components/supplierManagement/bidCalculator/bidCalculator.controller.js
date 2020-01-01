// LINT_TAG 6E512694ACFED333DC925F3576C908FB3166D3D81A2753A5D3B4CCCDDE8F4FD0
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

        gridConfig['onRowRemoving'] = (e) =>{
            $log.info( 'onRowRemoving', e );
            e.component.refresh();
        };

        gridConfig['onEditorPreparing'] = (e) => {
            let grid = e.component;
            if (e.row && e.row.data && e.dataField == "bidPrice" ) {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.bidPrice = args.value;
                    //calculate relative cost
                    e.row.data.relativeCost = (e.row.data.costFactor * args.value).toFixed(2);
                    //calculate adjusted cost
                    //      (vendor certification is evaluated by srSetup parameter - by vendor (V) or part (P) or both (B))
                    //  if vendor is not cerified then adjustedCost is the same as relativeCost
                    //  if vendor is cerified then
                    //      if credit for certification fixed dollar amount is setup in srSetup then adjusted cost is
                    //          adjustedCost = relativeCost - srSetup.certCreditAmount
                    //      if credit for certification percentage is setup in srSetup then adjusted cost is
                    //          adjustedCost = relativeCost - (relativeCost * srSetup.certCreditPercent / 100)
                    //      if both credit for certification and percentage are setup then apply both credits
                    e.row.data.adjustedCost = e.row.data.relativeCost;
                    let tmpCost = e.row.data.relativeCost;
                    if (e.row.data.certified) {
                        tmpCost = tmpCost - e.row.data.certCreditAmount;
                        tmpCost = tmpCost - (tmpCost * e.row.data.certCreditPercent / 100);
                        if (tmpCost > 0) {
                            e.row.data.adjustedCost = tmpCost.toFixed(2);
                        }
                    }
                };
            }

            if (e.row && e.row.data && e.dataField == "siteCode" ) {
                // let rowIndex = e.row.dataIndex;
                e.editorOptions.onValueChanged = function (args) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.siteCode = args.value;
                    self.query = e.row.data.supplierId.toUpperCase();
                    let params = self.getParamBase();
                    params.supplierId = e.row.data.supplierId.toUpperCase();
                    self.bidCalculatorService.getSupplierData(params)
                        .then(data => {
                            e.row.data.siteCodeList = data.siteList;
                            e.row.data.siteRatingList = data.siteRating;
                            self.siteCodeList = data.siteList;
                            e.row.data.supplierName = data.supplierName;
                            e.row.data.ratingType = data.ratingType;
                            e.row.data.certCreditAmount = data.certCreditAmount;
                            e.row.data.certCreditPercent = data.certCreditPercent;
                            let foundSite = false;
                            angular.forEach(data.siteRating, function (value, key) {
                                if (value.siteCode === e.row.data.siteCode || (value.siteCode == '' && e.row.data.siteCode == 'N/A')) {
                                    e.row.data.costFactor = value.costFactor;
                                    e.row.data.rating = value.rating;
                                    e.row.data.certified = value.certified;
                                    foundSite = true;
                                } else if (!foundSite) {
                                    e.row.data.costFactor = 0;
                                    e.row.data.rating = "";
                                    e.row.data.certified = undefined;
                                }
                            });
                            if (e.row.data.siteRatingList.length == 0) {
                                e.row.data.ratingType = "NOT FOUND";
                                e.row.data.costFactor = 0;
                                e.row.data.rating = "";
                                e.row.data.certified = undefined;
                            }
                        });
                };
            }
        };

        gridConfig.onRowInserting = ( e ) => {
            $log.info( 'onRowInserting', e );
            e.data.supplierId = '';
            e.data.siteCode = '';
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
            // if (e.selectedRowsData && e.selectedRowsData[0] && e.selectedRowsData[0].siteCodeList) {
            //     self.siteCodeList = e.selectedRowsData[0].siteCodeList;
            // } else {
            //     self.siteCodeList = [];
            // }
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
                                    // $log.info( 'onValueChanged', args );
                                    self.query = e.value.toUpperCase();
                                    let params = self.getParamBase();
                                    params.supplierId = e.value.toUpperCase();
                                    self.bidCalculatorService.getSupplierData(params)
                                        .then(data => {
                                            options.data.siteCodeList = data.siteList;
                                            options.data.siteRatingList = data.siteRating;
                                            self.siteCodeList = data.siteList;
                                            options.data.supplierName = data.supplierName;
                                            options.data.siteCode = "";
                                            options.data.ratingType = data.ratingType;
                                            options.data.certCreditAmount = data.certCreditAmount;
                                            options.data.certCreditPercent = data.certCreditPercent;
                                            let foundSite = false;
                                            angular.forEach(data.siteRating, function (value, key) {
                                                if (value.siteCode === options.data.siteCode || (value.siteCode == '' && options.data.siteCode == 'N/A')) {
                                                    options.data.costFactor = value.costFactor;
                                                    options.data.rating = value.rating;
                                                    options.data.certified = value.certified;
                                                    foundSite = true;
                                                } else if (!foundSite) {
                                                    options.data.costFactor = 0;
                                                    options.data.rating = "";
                                                    options.data.certified = undefined;
                                                }
                                            });
                                            if (options.data.siteRatingList.length == 0) {
                                                options.data.ratingType = "NOT FOUND";
                                                options.data.costFactor = 0;
                                                options.data.rating = "";
                                                options.data.certified = undefined;
                                            }
                                        });
                                }
                            });
                        let template = "";
                        template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridSupplierFindForm(${options.rowIndex})">`;
                        template += `</i>`;
                        cellElement.append(self.$compile(template)(self.scope));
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

    findPart() {
        if (this.partNumber) {
            this.bidCalculatorService.getPartInfo(this.partNumber)
                .then(data => {
                    $log.info('Received: ', data);
                    if (!data.message) {
                        this.partNumberDescription = data.partNumberDescription;
                        this.commodityCode = data.commodityCode;
                    }
                });
        }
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
        this.supplierBidsAndData = [];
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
            this.currentSelectedKeyData.siteCode = row.siteCode;
            let params = this.getParamBase();
            params.supplierId = row.supplierNumber;
            this.bidCalculatorService.getSupplierData(params)
                .then(data => {
                    this.currentSelectedKeyData.siteCodeList = data.siteList;
                    this.currentSelectedKeyData.siteRatingList = data.siteRating;
                    this.currentSelectedKeyData.supplierName = data.supplierName;
                    this.currentSelectedKeyData.ratingType = data.ratingType;
                    this.currentSelectedKeyData.certCreditAmount = data.certCreditAmount;
                    this.currentSelectedKeyData.certCreditPercent = data.certCreditPercent;
                    // if (data.siteList.length == 1) {
                    //     this.currentSelectedKeyData.siteCode = data.siteList[0].siteCode;
                    // }
                    let foundSite = false;
                    let self =  this;
                    angular.forEach(data.siteRating, function (value, key) {
                        if (value.siteCode === row.siteCode || (value.siteCode == '' && row.siteCode == 'N/A')) {
                            self.currentSelectedKeyData.costFactor = value.costFactor;
                            self.currentSelectedKeyData.rating = value.rating;
                            self.currentSelectedKeyData.certified = value.certified;
                            foundSite = true;
                        } else if (!foundSite) {
                            self.currentSelectedKeyData.costFactor = 0;
                            self.currentSelectedKeyData.rating = "";
                            self.currentSelectedKeyData.certified = undefined;
                        }
                    });
                });
        }
    }
}

export default BidCalculatorController;
