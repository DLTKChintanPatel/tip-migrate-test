// LINT_TAG ECC1802EBE592C0982A2A81D8D9ABE79AF4042C7A208A7E8008F3EBE2398AFF8
'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import QueryBuilderController from '../../common/queryBuilder/queryBuilder.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from '../../grid/grid.controller';

class SupplierQueryController extends SupplierMasterController {
    constructor(supplierQueryService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('supplierQuery', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);

        this.gridContainer = 'gridContainer';
        this.gridInstance = null;
        this.gridConfig = null;
        this.supplierQueryService = supplierQueryService;
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        this.smListGridContainer = 'smListGridContainer';
        this.smListGenericName = this.enums.SUPPLIER_MASTER_QUERY_GENERIC_NAME;
        this.caTypeListGridContainer = 'caTypeListGridContainer';
        this.vnumbers = this.userData.suppliers;
        this.firstLoad = true;
        this.pivotGridConfig = null;
        this.domain.setSupplierSelected(false);
        $log.info("domain.supplierSelected: " + this.domain.supplierSelected);

        // this.smListGridConfig = this.getListGridConfig();
        //
        this.vari = this.dataService.returnLanguage();
        let self = this;
        if (this.vari) {
            this.smListGridConfig = this.getListGridConfig(this.vari);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.smListGridConfig = self.getListGridConfig(self.vari);
            });
        }
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
            self.smListGridConfig = self.getListGridConfig(self.vari);
        });

        this.fromState = $stateParams.fromState;
        this.domain = suppliermasterdomain;
        this.parent = SupplierMasterController;
        this.fromState = $stateParams.fromState;
        this.location = $location;

        this.smDataLabels = {};
        this.counter = 1;

        this.gridCanEdit = true;
        this.activate();

        this.addCol = {};
        this.addCol.showLine = { "val": false, "display": "SHOW_LINE_DET" };
        // query builder component initialization
        this.queryArg = {
            "queryType":    'SM',
            "accessName":   'SRfrmSupplier3',
            "useDefault":   true,
            "autoLoad":     true,
            "loadFunction": this.loadSupplierList,
            "ctx":          this,
            "addCol":       this.addCol
        };

        this.loadUILayout();
        this.loadGVendor();
        this.initUISortingOptions();
        //this.isQueryBuilderExpanded = false;
        this.populateCodes();
        this.bindDataToScreen();

        $scope.$on('SUPPLIER_CHANGED', function(event, arg) {
            //self variable is a workaround to access scope variable in events
            self.loadGVendor();
            let dataGrid = getGridInstance(self.smListGridContainer);
            dataGrid.selectRows(self.domain.getCurrentSupplier(), false);
        });

        $scope.$on('SEND_QB_PREP', function(event, arg) {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });
    }

    getListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.supplierQueryService.getSupplierQueryGridColumnsT(this.vari[0]);
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        gridConfig.customizeColumns = (columns) => {
            console.log(columns);
            columns[1].visible = this.userData.activateSupplierBySiteCode;
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = true;
        //gridConfig['selection'] = { mode: "multiple" };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.smListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && this.domain.currentRecordIndex == null) {
                e.component.selectRowsByIndexes(0);
                this.smRowData = e.component.getSelectedRowsData(0)[0];
                if (this.smRowData) {
                    this.domain.currentRecordIndex = 0;
                    this.domain.setSmRecord(this.smRowData);
                    super.setHeaderInfo(this.smRowData);
                    this.domain.setCurrentSupplier(this.smRowData);
                    super.getSupplierSites();
                    this.domain.setCurrentSupplierNumber(this.smRowData.supplier);
                    this.domain.setSupplierBusinessUnit(this.smRowData.businessUnit);
                    this.domain.setSupplierReadOnly((this.smRowData.businessUnit == this.userData.businessUnit && this.smRowData.rstatus == 'A') ? false : true);
                }
            }

            if ( this.domain.currentRecordIndex != null) {
                this.smRowData = this.smListGridData[this.domain.currentRecordIndex];
                this.domain.setSmRecord(this.smRowData);
                super.setHeaderInfo(this.smRowData);
                this.domain.setCurrentSupplier(this.smRowData);
                super.getSupplierSites();
                this.domain.setCurrentSupplierNumber(this.smRowData.supplier);
                this.domain.setSupplierBusinessUnit(this.smRowData.businessUnit);
                this.domain.setSupplierReadOnly((this.smRowData.businessUnit == this.userData.businessUnit && this.smRowData.rstatus == 'A') ? false : true);
                this.changeSelectedRow();
            } else {
                this.firstLoad = false;
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.domain.dataEdited = false;
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            this.smRowData = e.data;
            if (this.smRowData) {
                if (gridDoubleClick(e)) {
                    this.navigateToGeneralTab(this.smRowData);
                } else {
                    this.domain.currentRecordIndex = this.smListGridData.indexOf(e.data);
                    this.domain.setSmRecord(this.smRowData);
                    this.domain.setCurrentSupplier(this.smRowData);
                    this.domain.setSupplierSelected(true);
                    $log.info("domain.supplierSelected: " + this.domain.supplierSelected);
                    this.domain.setCurrentSupplierNumber(this.smRowData.supplier);
                    this.domain.setSupplierBusinessUnit(this.smRowData.businessUnit);
                    this.domain.setSupplierReadOnly((this.smRowData.businessUnit == this.userData.businessUnit && this.smRowData.rstatus == 'A') ? false : true);
                }
            }
        };
        gridConfig.onRowRemoving = (e) => {
            $log.info('onRowRemoving', e);
        };
        gridConfig.onInitNewRow = (e) => {
            $log.info('onInitNewRow', e);
        };
        gridConfig.stateStoring = initGridStateStoring(this, this.smListGridContainer, this.smListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.smListGridContainer, this.smListGenericName, this.gridConfigList, this.vari[0]);
            //Add pivot grid button
            activatePivotGrid(e, this.vari[0], this.pivotGridConfig, this.smListGridData);
        };
        return gridConfig;
    }

    buildAdditionalGridColumns(self) {
        let dataGrid = getGridInstance( self.smListGridContainer );

        let addon;
        if (self.smListGridData && self.smListGridData[0] && self.smListGridData[0].additionalFields) {
            addon = self.smListGridData[0].additionalFields;
        }
        if (!addon) {
            addon = [];
        }
        let keepList = angular.copy(addon);
        let visCols = dataGrid.getVisibleColumns();
        $log.info("visCols: ", visCols);

        dataGrid.beginUpdate();
        // clear additional data columns not used in the current data set
        for (let i = visCols.length - 1; i >= 0; i--) {
            if (visCols[i].index < 0 || !visCols[i].dataField || !visCols[i].dataField.startsWith("additionalFields")) {
                continue;
            }
            let index = visCols[i].index;
            let dispName = "";
            if (visCols[i].name) {
                dispName = visCols[i].name.substring(3);
            }
            let idx = keepList.findIndex( item => item.displayName === dispName );
            if (idx < 0) {
                // not found, remove column
                dataGrid.deleteColumn(index);
                $log.info("delete: ", index);
            } else {
                // found, leave it and remove entry from keepList as it's been used.
                keepList.splice(idx, 1);
            }
        }
        // correctly connect or add columns as needed.
        for (let i = 0; i < addon.length; i++) {
            let name = "AD-" + addon[i].displayName;
            let field = "additionalFields[" + i + "].customValue";
            // existing field?
            let colopt = null;
            colopt = dataGrid.columnOption(name);
            if (colopt) {
                let index = colopt.index;
                dataGrid.columnOption(index, 'dataField', field);
                //dataGrid.columnOption(index, 'added.dataField', field);
                $log.info("connect columns: ", index, field);
            } else {
                let display = self.getVariMessage(addon[i].displayName);
                let type = "string";
                if (addon[i].name.includes("DATE")) {
                    type = "datetime";
                } else if (addon[i].name.includes("NUMBER")) {
                    type = "number";
                }
                let column = {
                    "name":      name,
                    "alignment": 'center',
                    "dataField": field,
                    "dataType":  type,
                    "caption":   display
                };
                dataGrid.addColumn(column);
                $log.info("addColumn: ", column);
            }
        }

        visCols = dataGrid.getVisibleColumns();
        $log.info("visCols after: ", visCols);
        dataGrid.endUpdate();
    }

    //**Get all the data to process CA and store into domain for use in another tabs*/
    getSM(rowData) {
        return this.supplierQueryService.getSmData(rowData);
    }

    defaultSuppliers() {
        this.dataService.getDefaultVNumbers().then(data =>{
            $log.info("defaultSuppliers: " + data.data);
            if ( data ) {
                $log.info("vnumbers: " + data.data.vnumbers.length);
                this.dataService.getUser().getUserData().suppliers = data.data.vnumbers;
                $log.info("suppliers: " + this.dataService.getUser().getUserData().suppliers.length);
            }
        });
    }

    navigateToGeneralTab(smRecord) {
        super.setHeaderInfo(smRecord);
        this.navigateToFirstAvailable(smRecord);
    }

    initUISortingOptions() {
        this.sortableOptionsSMDrawer = {
            "connectWith": '#SMSurveyResultsParentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.adminDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        };
        this.sortableOptionsCriticalView = {
            "connectWith": '#SMSurveyResultsParentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.criticalView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        };
        // this.sortableOptionsQuantityView = {
        //     connectWith: '#SMSurveyResultsParentId .tipitem',
        //     'ui-floating': true,
        //     stop: (e, ui) => {
        //         var logEntry = this.quantityView.map(function (i) {
        //             return i.id;
        //         }).join(', ');
        //     }
        // }
        this.sortableOptionsStandardView = {
            "connectWith": '#SMSurveyResultsParentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.standardView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        };
    }

    //assingViewDataSources(criticalView, quantityView, standardView, adminDrawerView) {
    assingViewDataSources(criticalView, standardView, adminDrawerView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(standardView);
        //this.assignUILayoutDataSources(quantityView);
        this.assignUILayoutDataSources(adminDrawerView);
    }

    loadUILayout() {
        //let smType = this.smRecord.smType
        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   'supplierQuery',
            "businessUnit": this.userData.businessUnit
        };
        super.loadUILayout(params).then(result =>{
            if (result && angular.isString(result.layoutObject)) {
                this.defaultUiFields();
                let uiLayoutObj = angular.fromJson(result.layoutObject);
                if (uiLayoutObj) {
                    $log.info("Loading custom layout from server");
                    let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.standardView, uiLayoutObj.adminDrawerView ]);
                    let allDefaultElements = super.createAndLoadLookUpMap([ this.criticalView, this.standardView, this.adminDrawerView ]);
                    if (uiLayoutObj.criticalView) {
                        this.criticalView = this.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
                    }
                    if (uiLayoutObj.standardView) {
                        this.standardView = this.mergeUiLayout(uiLayoutObj.standardView, this.standardView, allSavedElements, allDefaultElements);
                    }
                    if (uiLayoutObj.adminDrawerView) {
                        this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                    }
                }
            } else {
                this.defaultUiFields();
                //$log.info("using default UI Layout for screen:"+params.screenName+" type:"+smType);
                if (result && result.message) {
                    $log.warn("Error from server on uiLoad: ", result.message);
                }
            }
            this.assingViewDataSources(this.criticalView, this.standardView, this.adminDrawerView);
            let combinedArrayOfAllSection = [ this.criticalView, this.standardView, this.adminDrawerView ];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            if (this.smRecord) {
                if (this.smRecord.smStatus && this.smRecord.smStatus !== 'NEW') {
                    this.setScreenViewOnly();
                }
            }
            //this.drawAsterisks();
            this.applyMenuItemAccess();
            this.domain.setSupplierReadOnly((this.smRecord.businessUnit == this.userData.businessUnit && this.smRecord.rstatus == 'A') ? false : true);
            // this.domain.query = this.getDefaultQuery();
            // this.domain.setQuery(this.domain.query);
            // this.loadSupplierList(this.domain.query);
        });
    }

    triggerDependencyChangesForQuantityViewUiFields() {
        this.quantityView.forEach(element => {
            if (element.ngChangeEvent) {
                element.ngChangeEvent.call(this, element.bindValue, element.id);
            }
        });
    }

    activate() {
        super.activate();
        this.smRecord = {};
        this.smLineItem = {};
        // this.populateCodes();
    }

    loadSupplierList(query) {
        //query = ( query? query:" AND  G_VENDOR.V_NUMBER  IN ('')" );
        $log.info("loadSupplierList: " + query);
        if ( query ) {
            this.domain.setQuery(query);
            var self = this;
            this.smListGridData = this.supplierQueryService.getSupplierListData(query)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        self.warningMessage = self.getVariMessage(data.message);
                        angular.element( '#warningMess' ).modal( 'show' );
                        //this.$state.go('error', { data: data.message });
                    } else {
                        self.smListGridData = data.supplierListResponseDTO;
                        self.buildAdditionalGridColumns(self);
                        self.pivotGridConfig = updatePivotGridConfig(self.smListGridData);
                        // this.domain.currentRecordIndex = 0;
                        if (self.smListGridData) {
                            for (var i = 0; i < self.smListGridData.length; i++) {
                                self.smListGridData[i].lastReceipt = self.dateToFrmtDate(self.smListGridData[i].lastReceipt);
                                // this.smListGridData[i].appliesToFRACAS = (this.smListGridData[i].appliesToFRACAS == 'F'? true : false);
                                // this.smListGridData[i].supplierLimitedToToolManufacturing = (this.smListGridData[i].supplierLimitedToToolManufacturing == 'F'? true : false);
                                // this.smListGridData[i].srCategory = 'F';
                                // this.smListGridData[i].supplierType = 'F';
                            }
                            //this.loadUILayout();
                            self.domain.setSupplierList(self.smListGridData);
                            if (self.smListGridData.length) {
                                self.domain.setCurrentSupplier(self.domain.supplierList[0]);
                                self.domain.setSupplierSelected(true);
                            } else {
                                self.domain.setCurrentSupplier('UNKNOWN');
                                self.domain.setSupplierSelected(false);
                            }
                            self.domain.setDomainData(self.smListGridData);
                        }
                        self.loadUILayout();
                        $log.info('loadSupplierList RESULTS: ', self.smListGridData);
                    }
                });

            //this.loadUILayout();
            this.sortableOptionsSMDrawer = {
                "connectWith": '#SMSurveyResultsParentId .tipitem',
                'ui-floating': true,
                "stop":        (e, ui) => {
                    var logEntry = this.adminDrawerView.map(function (i) {
                        return i.id;
                    }).join(', ');
                }
            };
            this.sortableOptionsCriticalView = {
                "connectWith": '#SMSurveyResultsParentId .tipitem',
                'ui-floating': true,
                "stop":        (e, ui) => {
                    var logEntry = this.criticalView.map(function (i) {
                        return i.id;
                    }).join(', ');
                }
            };
            this.sortableOptionsQuantityView = {
                "connectWith": '#SMSurveyResultsParentId .tipitem',
                'ui-floating': true,
                "stop":        (e, ui) => {
                    var logEntry = this.quantityView.map(function (i) {
                        return i.id;
                    }).join(', ');
                }
            };
            this.sortableOptionsStandardView = {
                "connectWith": '#SMSurveyResultsParentId .tipitem',
                'ui-floating': true,
                "stop":        (e, ui) => {
                    var logEntry = this.standardView.map(function (i) {
                        return i.id;
                    }).join(', ');
                }
            };
        } else {
            if (this.domain.supplierList && this.domain.supplierList.length > 0) {
                this.smListGridData = this.domain.supplierList;
            } else {
                this.smListGridData = [];
            }

            if (this.smListGridData) {
                for (var i = 0; i < this.smListGridData.length; i++) {
                    this.smListGridData[i].lastReceipt = this.dateToFrmtDate(this.smListGridData[i].lastReceipt);
                    // this.smListGridData[i].appliesToFRACAS = (this.smListGridData[i].appliesToFRACAS == 'F'? true : false);
                    // this.smListGridData[i].supplierLimitedToToolManufacturing = (this.smListGridData[i].supplierLimitedToToolManufacturing == 'F'? true : false);
                    // this.smListGridData[i].srCategory = 'F';
                    // this.smListGridData[i].supplierType = 'F';
                }
                //this.loadUILayout();
                this.domain.setSupplierList(this.smListGridData);
                this.pivotGridConfig = updatePivotGridConfig(this.smListGridData);
                if (this.smListGridData.length) {
                    this.domain.setCurrentSupplier(this.domain.supplierList[0]);
                    this.domain.setSupplierSelected(true);
                } else {
                    this.domain.setCurrentSupplier('UNKNOWN');
                    this.domain.setSupplierSelected(false);
                }
            }
            this.loadUILayout();
            $log.info('loadSupplierList RESULTS: ', this.smListGridData);
            if (this.domain.currentSupplier) {
                let dataGrid = getGridInstance(this.smListGridContainer);
                if ( dataGrid ) {
                    dataGrid.selectRows(this.domain.currentSupplier, false);
                }
            }
        }
    }

    defaultUiFields() {
        this.adminDrawerView = [
            {
                "id":             "supplierName",
                "elementType":    "input",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "smDataLabels",
                "bindValue":      "supplierName"
            },
            {
                "id":             "supplierType",
                "elementType":    "input",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "smDataLabels",
                "bindValue":      "smSupplierType"
            },
            {
                "id":             "smSRCategory",
                "elementType":    "input",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "smDataLabels",
                "bindValue":      "smSRCategory"
            },
            {
                "id":             "parentSupplierID",
                "elementType":    "input",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "smDataLabels",
                "bindValue":      "parentSupplierID"
            },
            {
                "id":             "smSubtierSupplier",
                "elementType":    "input",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "smDataLabels",
                "bindValue":      "smSubtierSupplier"
            },
            {
                "id":             "smSupplierStatus",
                "elementType":    "input",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "smDataLabels",
                "bindValue":      "smSupplierStatus"
            },
            {
                "id":             "smMRPStatus",
                "elementType":    "input",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "smDataLabels",
                "bindValue":      "smMRPStatus"
            },
            {
                "id":             "smParentSupplier",
                "elementType":    "input",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "smDataLabels",
                "bindValue":      "smParentSupplier"
            },
            {
                "id":             "smProcessCode",
                "elementType":    "input",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "smDataLabels",
                "bindValue":      "smProcessCode"
            },
            {
                "id":             "smCommodityCode",
                "elementType":    "input",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "smDataLabels",
                "bindValue":      "smCommodityCode"
            },
            {
                "id":             "smSRCategory",
                "elementType":    "input",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "smDataLabels",
                "bindValue":      "smSRCategory"
            },
            {
                "id":             "smParentSupplier",
                "elementType":    "input",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "smDataLabels",
                "bindValue":      "smParentSupplier"
            },
            {
                "id":             "smCity",
                "elementType":    "input",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "smDataLabels",
                "bindValue":      "smCity"
            },
            {
                "id":             "smState",
                "elementType":    "input",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "smDataLabels",
                "bindValue":      "smState"
            },
            {
                "id":             "smZip",
                "elementType":    "input",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "smDataLabels",
                "bindValue":      "smZip"
            },
            {
                "id":             "smPartNumber",
                "elementType":    "input",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "smDataLabels",
                "bindValue":      "smPartNumber"
            }
        ];
        this.criticalView = [];

        this.standardView = [];
    }

    /** bindDataToScreen binds the SM information to the UI: Fields, grids and the SM Objective attachment bar. */
    bindDataToScreen() {
        //this.populateCodes();
        this.loadUILayout();
    }

    populateCodes() {
        var lang = this.vari[0];

        this.smDataLabels.smSupplierName = lang.SUPPLIER_NAME;
        this.smDataLabels.smSupplierType = lang.SUPPLIER_TYPE;
        this.smDataLabels.smSRCategory = lang.SR_CATEGORY;
        this.smDataLabels.smParentSupplier = lang.PARENT_SUPPLIER;
        this.smDataLabels.smSubtierSupplier = lang.SUBTIER_SUPPLIER;
        this.smDataLabels.smSupplierStatus = lang.SM_SUPPLIER_STATUS;
        this.smDataLabels.smMRPStatus = lang.SM_MRP_STATUS;
        this.smDataLabels.smProcessCode = lang.PROCESS_CODE;
        this.smDataLabels.smCommodityCode = lang.COMMODITY_CODE;
        this.smDataLabels.smCity = lang.CITY;
        this.smDataLabels.smState = lang.STATE;
        this.smDataLabels.smZip = lang.ZIP;
        this.smDataLabels.smPartNumber = lang.PART_NUMBER;
        this.smDataLabels.smDUNSNumber = lang.DUNS_NUMBER;
        this.smDataLabels.smCageCode = lang.CAGE_CODE;
        this.smDataLabels.smBusinessUnit = lang.BUSINESS_UNIT;
        this.smDataLabels.smSiteCode = lang.SITE_CODE;
        this.smDataLabels.smHostId = lang.HOST_ID;
        this.smDataLabels.smCapabilityCode = lang.CAPABILITY_CODE;
    }

    loadGVendor() {
        let gVendorRequestDto = {
            "vnumber":      this.domain.getCurrentSupplierNumber(),
            "businessUnit": this.domain.getSupplierBusinessUnit()
        };
        this.dataService.getGVendor(gVendorRequestDto)
            .then(data => {
                this.smRecord.supplier = data.data.vnumber;
                this.smRecord.supplierName = data.data.vname;
                this.smRecord.mrp_Status = data.data.mrp_Status;
                this.smRecord.parentSupplierID = data.data.parentVNumber;
                this.smRecord.poYearToDate = data.data.poYrToDateAmt;
                this.smRecord.previousYearPOTotal = data.data.prevsYrPoTotalAmt;
                this.smRecord.paymentYearToDate = data.data.pymntYrToDateAmt;
                this.smRecord.supplierLimitedToToolManufacturing = data.data.toolMfgOnly;
                this.smRecord.attachmentGrp = data.data.attachmentGrp;
                this.smLineItem.vtype = data.data.vtype;
                this.smRecord.supplierMtsn = data.data.supplierMtsn;
                this.smRecord.appliesToFracas = data.data.appliesToFracas;
                this.smRecord.fromHost = data.data.fromHost;
                this.smRecord.vstatus = data.data.vstatus;
                this.smRecord.rstatus = data.data.rstatus;
                this.smRecord.supplierStatus = data.data.supplierStatus;
                this.smRecord.businessUnit = data.data.businessUnit;
                this.smRecord.dateLastLogin = data.data.dateLastLogin;
                this.smRecord.lastReceipt = data.data.VLastRec;

                // super.setHeaderInfo(this.smRecord);
                if ( this.smRecord.businessUnit == this.userData.businessUnit && this.smRecord.rstatus == 'A') {
                    this.domain.setSupplierReadOnly(false);
                } else {
                    this.domain.setSupplierReadOnly(true);
                }
            });
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
        For accessType == "E" default permissions will apply*/
        if (this.userData.restrictSupplier && this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    setScreenViewOnly() {
        this.isSmSupplierQueryViewOnly = true;
        this.gridCanEdit = false;
        let combinedArrayOfAllSection = [ this.criticalView, this.standardView, this.adminDrawerView ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.smListGridContainer);
        dataGrid.selectRows(this.smRowData, false);
    }
}
export default SupplierQueryController;
