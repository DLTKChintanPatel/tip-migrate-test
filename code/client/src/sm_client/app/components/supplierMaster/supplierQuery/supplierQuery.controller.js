// LINT_TAG BCC861F829C3E75C26EBC43ED7A52153DB50FE8A4E58064984B8BDD1304E44DD
'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import QueryBuilderController from '../../common/queryBuilder/queryBuilder.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from '../../grid/grid.controller';

class SupplierQueryController extends SupplierMasterController {
    constructor(supplierQueryService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('supplierQuery', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);

        this.gridContainer = 'gridContainer';
        this.gridInstance = null;
        this.gridConfig = null;
        this.supplierQueryService = supplierQueryService;
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        this.smListGridContainer = 'smListGridContainer';
        if (this.userData.activateSupplierBySiteCode) {
            this.smListGenericName = this.enums.SUPPLIER_MASTER_QUERY_GENERIC_NAME_SITE_MANAGED;
        } else {
            this.smListGenericName = this.enums.SUPPLIER_MASTER_QUERY_GENERIC_NAME_NON_SITE_MANAGED;
        }
        this.caTypeListGridContainer = 'caTypeListGridContainer';
        this.vnumbers = this.userData.suppliers;
        this.firstLoad = true;
        this.pivotGridConfig = null;
        this.messageDialogBoxService = messageDialogBoxService;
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
        this.smListGridData = [];
        this.loadPivotGrid = true;
        this.pivotGridContainer = this.enums.SUPPLIER_MASTER_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = this.enums.SUPPLIER_MASTER_LIST_PIVOT_GENERIC_NAME;

        this.smDataLabels = {};
        this.counter = 1;

        this.gridCanEdit = true;
        this.activate();
        this.addCol = {};
        this.addCol.active = {
            "display": 'ACTIVE',
            "val":     true
        };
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

        $scope.$on('SUPPLIER_CHANGED', (event, arg) => {
            //self variable is a workaround to access scope variable in events
            self.smRecord = self.smRowData = self.domain.getSmRecord();
            self.loadGVendor().then(() => self.changeSelectedRow());
            self.clearDone();
        });

        $scope.$on('SEND_QB_PREP', function(event, arg) {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

        self.mapSource = new DevExpress.data.DataSource({
            "store":    this.smListGridData,
            "paginate": false
        });

        this.timeout(() => {
            this.setPivotGridConfig();
        }, 100);
    }

    getListGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.supplierQueryService.getSupplierQueryGridColumnsT(this.vari[0], this.userData.activateSupplierBySiteCode);
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        //gridConfig['selection'] = { mode: "multiple" };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 16
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
            self.domain.dataEdited = false;
            self.clearDone();
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e, true);
            var dataGrid = getGridInstance(self.smListGridContainer);

            let filter = dataGrid.getCombinedFilter();
            $log.info('filter', filter);
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && self.domain.getCurrentSupplier() == null) {
                e.component.selectRowsByIndexes(0);
                self.smRowData = e.component.getSelectedRowsData(0)[0];
                if (self.smRowData) {
                    self.domain.currentRecordIndex = 0;
                    self.domain.setSmRecord(self.smRowData);
                    this.smRecord = self.smRowData;
                    super.setHeaderInfo(self.smRowData);
                    self.domain.setCurrentSupplier(self.smRowData);
                    self.domain.setCurrentSiteCode(self.smRowData.siteCode);
                    super.getSupplierSites();
                    self.domain.setCurrentSupplierNumber(self.smRowData.supplier);
                    self.domain.setSupplierBusinessUnit(self.smRowData.businessUnit);
                    self.domain.setSupplierReadOnly((self.smRowData.businessUnit == self.userData.businessUnit && self.smRowData.rstatus == 'A') ? false : true);
                    self.getSrSetupRecord(self.smRowData).then(data => self.domain.setSrSetup(data));
                }
            }

            // if ( keys.length == 0 && self.smListGridData && self.domain.currentRecordIndex != null) {
            //     self.smRowData = self.smListGridData[self.domain.currentRecordIndex];
            //     if (self.smRowData) {
            //         self.domain.setSmRecord(self.smRowData);
            //         this.smRecord = self.smRowData;
            //         super.setHeaderInfo(self.smRowData);
            //         self.domain.setCurrentSupplier(self.smRowData);
            //         self.domain.setCurrentSiteCode(self.smRowData.siteCode);
            //         super.getSupplierSites();
            //         self.domain.setCurrentSupplierNumber(self.smRowData.supplier);
            //         self.domain.setSupplierBusinessUnit(self.smRowData.businessUnit);
            //         self.domain.setSupplierReadOnly((self.smRowData.businessUnit == self.userData.businessUnit && self.smRowData.rstatus == 'A') ? false : true);
            //         self.changeSelectedRow();
            //         self.getSrSetupRecord(self.smRowData).then(data => self.domain.setSrSetup(data));
            //     }
            // } else {
            //     self.firstLoad = false;
            // }

            if (self.mapSource) {
                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentGridResults = self.mapSource.store()._array.slice();

                if (filter || sortOptions) {
                    self.mapSource.load().done(function (items) {
                        self.domain.currentGridResults = items;
                        self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.getCurrentSupplier());
                    });
                } else {
                    self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.getCurrentSupplier());
                }
            }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.smRowData = e.data;
                if (self.smRowData) {
                    if (gridDoubleClick(e)) {
                        self.getSrSetupRecord(self.smRowData)
                            .then(data => {
                                self.domain.setSrSetup(data);
                                self.navigateToGeneralTab(self.smRowData);
                            });
                    } else {
                        self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.data);
                        self.domain.setSmRecord(self.smRowData);
                        this.smRecord = self.smRowData;
                        self.domain.setCurrentSupplier(self.smRowData);
                        self.domain.setSupplierSelected(true);
                        self.domain.setCurrentSiteCode(self.smRowData.siteCode ? self.smRowData.siteCode : (self.userData.businessUnitObj.activateSupplierBySiteCode !== 'T' ? self.userData.businessUnitObj.defaultSiteCode : ""));
                        $log.info("domain.supplierSelected: " + self.domain.supplierSelected);
                        self.domain.setCurrentSupplierNumber(self.smRowData.supplier);
                        self.domain.setSupplierBusinessUnit(self.smRowData.businessUnit);
                        self.domain.setSupplierReadOnly((self.smRowData.businessUnit == self.userData.businessUnit && self.smRowData.rstatus == 'A') ? false : true);
                        self.timeout(() => {
                            self.getSrSetupRecord(self.smRowData).then(data => self.domain.setSrSetup(data));
                        }, 360);
                    }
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
            getToolBarConfig(e, self, self.smListGridContainer, self.smListGenericName, self.gridConfigList, self.vari[0]);

            let mr = {
                "location": "after",
                "widget":   "dxButton",
                "options":  {
                    "hint":    self.vari[0].REFRESH,
                    "icon":    "refresh",
                    "onClick": () => {
                        self.refreshList();
                    }
                }
            };
            e.toolbarOptions.items.push(mr);

            //Add pivot grid button
            self.findFormLoaded = {};
            activatePivotGrid(e, self.vari[0], self.findFormLoaded);
        };
        return gridConfig;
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

    loadSupplierList(query, qsource) {
        if (qsource == 'QF') {
            this.domain.qfQuery = angular.copy(query);
        }
        //query = ( query? query:" AND  G_VENDOR.V_NUMBER  IN ('')" );
        $log.info("loadSupplierList: " + query);
        if ( query ) {
            query.rStatus = this.addCol.active.val ? 'A' : 'I';
            this.domain.setQuery(query);
            var self = this;
            this.smListGridData = this.supplierQueryService.getSupplierListData(query)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message && !self.isMessageTypeInfo(data.message, data.messageType, self.messageDialogBoxService)) {
                        self.warningMessage = self.getVariMessage(data.message);
                        angular.element( '#warningMessSupplierQuery' ).modal( 'show' );
                        //this.$state.go('error', { data: data.message });
                    } else {
                        self.pivotGridConfig = {};
                        self.loadPivotGrid = false;
                        self.smListGridData = data.supplierListResponseDTO;
                        self.mapSource = new DevExpress.data.DataSource({
                            "store":    this.smListGridData,
                            "paginate": false
                        });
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
                        self.timeout(() => {
                            self.loadPivotGrid = true;
                            self.setPivotGridConfig();
                        }, 100);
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
            this.pivotGridConfig = {};
            this.loadPivotGrid = false;
            if (this.domain.supplierList && this.domain.supplierList.length > 0) {
                this.smListGridData = this.domain.supplierList;
            } else {
                this.smListGridData = [];
            }

            this.mapSource = new DevExpress.data.DataSource({
                "store":    this.smListGridData,
                "paginate": false
            });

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
                if (this.smListGridData.length) {
                    this.domain.setCurrentSupplier(this.domain.supplierList[0]);
                    this.domain.setSupplierSelected(true);
                } else {
                    this.domain.setCurrentSupplier('UNKNOWN');
                    this.domain.setSupplierSelected(false);
                }
            }
            this.loadUILayout();
            this.timeout(() => {
                this.loadPivotGrid = true;
                this.setPivotGridConfig();
            }, 100);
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
        if (this.domain.getCurrentSupplierNumber() && this.domain.getSupplierBusinessUnit()) {
            let gVendorRequestDto = {
                "vnumber":      this.domain.getCurrentSupplierNumber(),
                "businessUnit": this.domain.getSupplierBusinessUnit()
            };
            return this.dataService.getGVendor(gVendorRequestDto)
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
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
        For accessType == "E" default permissions will apply*/
        if (this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V") {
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

    refreshList() {
        let lastQuery = this.domain.getQuery();
        if (lastQuery) {
            this.loadSupplierList(lastQuery);
        }
    }

    setPivotGridConfig() {
        let columns = this.buildAdditionalGridColumns();
        this.pivotGridConfig = updatePivotGridConfig(this.smListGridData, this.pivotGridContainer, this, this.gridConfigList, this.pivotGridGenericName, columns);
        this.pivotGridConfig.stateStoring = initGridStateStoring(this, this.pivotGridContainer, this.pivotGridGenericName);
        this.pivotGridConfig.pivotgridcontainer = this.pivotGridContainer;
        this.pivotGridConfig.stategenericname = this.pivotGridGenericName;
    }

    buildAdditionalGridColumns() {
        let dataGrid = getGridInstance(this.smListGridContainer);
        let columns = this.supplierQueryService.getSupplierQueryGridColumnsT(this.vari[0], this.userData.activateSupplierBySiteCode);

        let additionalColumns = this.getAdditionalGridColumns(dataGrid, this.domain.currentGridResults, columns, []);
        additionalColumns = additionalColumns && additionalColumns.length > 0 ? additionalColumns : columns;
        return additionalColumns;
    }
}

export default SupplierQueryController;
