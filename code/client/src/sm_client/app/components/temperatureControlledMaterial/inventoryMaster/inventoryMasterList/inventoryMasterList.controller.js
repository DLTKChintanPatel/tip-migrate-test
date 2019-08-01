// LINT_TAG 9EA2E11B0DF3FD75DE91D1DC82F9707B5914DE5DC7F62278BD1BAB36220C208A
'use strict';
import InventoryMasterController from './../inventoryMaster.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    initGridStateStoring,
    getToolBarConfig,
    gridDoubleClick
} from './../../../grid/grid.controller';

import { setupConditionFormat, openConditionFormat } from './../../../common/conditionFormat/conditionFormat.controller';

class InventoryMasterListController extends InventoryMasterController {
    constructor(inventoryMasterListService, dataService, $state, inventoryMasterDomain, inventoryMasterService, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService) {
        super('inventoryMasterList', dataService, $state, $q, $scope, inventoryMasterDomain, inventoryMasterService, $stateParams, $compile, $timeout, messageDialogBoxService);

        let self = this;

        this.domain = inventoryMasterDomain;
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.inventoryMasterListService = inventoryMasterListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.messageDialogBoxService = messageDialogBoxService;
        this.inventoryMasterListGridContainer = this.enums.INVENTORY_MASTER_LIST_GRID_CONTAINER;
        this.inventoryMasterListGenericName = this.enums.INVENTORY_MASTER_LIST_GRID_GENERIC_NAME;

        $scope.$on('INVENTORY_MASTER_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.inventoryMasterListGridData ? this.domain.inventoryMasterListGridData.slice() : [],
            "paginate": false
        });
        this.inventoryMasterListGridConfig = this.getListGridConfig(this);

        this.queryArg = {
            "queryType":           'TCM',
            "accessName":          '',
            "useDefault":          true,
            "loadFunction":        this.loadIMListGrid,
            "autoLoad":            false,
            "ctx":                 this,
            "addCol":              this.domain.addCol,
            "barCodeHandleMethod": this.barCodeHandleMethod
        };

        $scope.$on('SEND_QB_PREP', function (event, arg) {
            $scope.$broadcast('PREP_QUERYBUILDER', self.queryArg);
        });

        $scope.$on('CONDITIONFORMAT_READY', function (event, val) {
            setupConditionFormat(self, "SN");
        });
    }

    barCodeHandleMethod() {
        let barCodeString = this.valsrc['criteria-1'];
        if (barCodeString && barCodeString.startsWith('PN:')) {
            let keyValuePair = this.parseValueFromBarcodeString(barCodeString);
            if (this.colsrc.quickFields.find(item => item.id == this.colsrc['column-1']).name == 'Part Number') {
                if (keyValuePair['PN']) {
                    this.valsrc['criteria-1'] = keyValuePair['PN'];
                }
            } else if (this.colsrc.quickFields.find(item => item.id == this.colsrc['column-1']).name == 'Inventory Item Number') {
                if (keyValuePair['INV']) {
                    this.valsrc['criteria-1'] = keyValuePair['INV'];
                }
            }
        }
    }

    loadIMListGrid(params) {
        const self = this;
        if (!params) {
            params = {};
        }

        params.businessUnit = this.userData.businessUnit;
        params.rStatus = this.domain.addCol.showLine.val ? 'A' : 'I';
        params.containerOpened = this.domain.containerOpened;

        this.dataService.getTcmInventoryList(params)
            .then(data => {
                self.domain.isDataLoading = false;
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.inventoryMasterListGridData = data.data.inventoryRecords;
                    self.mapSource = new DevExpress.data.DataSource({
                        "store":    self.domain.inventoryMasterListGridData ? self.domain.inventoryMasterListGridData : [],
                        "paginate": false
                    });
                    if (self.domain.inventoryMasterListGridData.length) {
                        self.domain.currentIMIndex = 0;
                        self.domain.currentSelectedIM = self.domain.inventoryMasterListGridData[self.domain.currentIMIndex];
                        self.changeSelectedRow();
                    }
                }
            });
    }

    changeSelectedRow() {
        this.domain.currentSelectedIM.shelfLifeExpirationDate = new Date(this.domain.currentSelectedIM.shelfLifeExpirationDate);
        let dataGrid = getGridInstance(this.inventoryMasterListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedIM, false);

        this.updateQRImage(this.domain.currentSelectedIM);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.inventoryMasterListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.inventoryMasterListGridContainer);

            if (this.domain.inventoryMasterListGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedIM;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    let inventoryMasterRowData = e.component.getSelectedRowsData(0)[0];
                    if (inventoryMasterRowData) {
                        this.domain.currentSelectedIM = inventoryMasterRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentInventoryMasterListGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            self.domain.currentInventoryMasterListGridResults = items;
                            self.domain.currentIMIndex = 0;
                            if (self.domain.currentInventoryMasterListGridResults.length > 0) {
                                self.domain.currentSelectedIM =
                                    self.domain.currentInventoryMasterListGridResults[self.domain.currentIMIndex];
                            }
                            self.changeSelectedRow();
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.inventoryMasterListGridContainer, self.inventoryMasterListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.inventoryMasterListGridContainer, self.inventoryMasterListGenericName, self.gridConfigList, self.vari[0]);
            //Add conditional formatting icons
            let settings = {
                "location": "after",
                "widget":   "dxButton",
                "options":  {
                    "hint":     self.vari[0].CONDITIONAL_FORMATTING,
                    "disabled": true,
                    "icon":     "fa fa-dashboard",
                    "onClick":  function () {
                        openConditionFormat();
                    },
                    "onInitialized": function (e) {
                        self.getPwAdmin(e);
                    },
                }
            };
            e.toolbarOptions.items.unshift(settings);
        };
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                self.$state.go('app.inventorymaster.inventory');
            } else {
                self.domain.currentSelectedIM = e.data;
                self.domain.currentIMIndex = this.domain.inventoryMasterListGridData.indexOf(e.data);
                self.changeSelectedRow();
            }
        };

        return gridConfig;
    }
}

export default InventoryMasterListController;
