import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { QueryBuilderConfig, QueryBuilderField, QueryParamsType, QuerySourceType } from "../../tipBasicComponents/query-builder/query-builder.types";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SupplierQueryService } from "./supplierQuery.svc";
import $log from 'hlog';
import DataSource from "devextreme/data/data_source";
import { GridComponent, gridDoubleClick } from "../../tipBasicComponents/grid/grid.component";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { TipPivotGridComponent } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { TipQaUiElement } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { TipPivotGridHelper } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper";
import PivotGridDataSource from "devextreme/ui/pivot_grid/data_source";
import lodash from "lodash";


@Component({
    templateUrl: './supplierQuery.html',
    selector: 'supplier-query'
})
export class SupplierQueryComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    queryArg: QueryBuilderConfig;
    autoload: boolean;
    addCol: {[key: string]: QueryBuilderField;};
    gridContainer: string;
    gridInstance: any;
    gridConfig: any;
    internalUser: boolean;
    smListGridContainer: string;
    smListGenericName: string;
    caTypeListGridContainer: string;
    vnumbers: any;
    firstLoad: boolean;
    pivotGridConfig: any;
    smListGridConfig: any;
    fromState: any;
    smListGridData: any[];
    loadPivotGrid: boolean;
    pivotGridContainer: string;
    pivotGridGenericName: string;
    smDataLabels: any;
    counter: number;
    gridCanEdit: boolean;
    smRecord: any;
    smRowData: any;
    mapSource: DataSource;
    smListGridHelper: GridHelper;
    criticalView: TipQaUiElement[];
    standardView: TipQaUiElement[];
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;
    smLineItem: any;
    @ViewChild('smListGrid') smListGrid: GridComponent;
    isSmSupplierQueryViewOnly: boolean;
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource: PivotGridDataSource;

    constructor( public domain: SupplierMasterDomainNew, public tipSharedService: TipSharedService, public supplierQueryService: SupplierQueryService,
        public notificationService: NotificationService, public supplierMasterService: SupplierMasterService) {
        super('supplierQuery', domain, tipSharedService, notificationService, supplierMasterService);
    }

    ngOnInit(): void {
        super.onInit();
        this.gridContainer = 'gridContainer';
        this.gridInstance = null;
        this.gridConfig = null;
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
        this.domain.setSupplierSelected(false);
        $log.info("domain.supplierSelected: " + this.domain.supplierSelected);

        // this.smListGridConfig = this.getListGridConfig();
        //
        this.vari = this.dataService.returnLanguage();
        let self = this;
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
            "addCol":       this.addCol
        };
        this.subscribeToEventQueueService(this.domain, "SUPPLIER_CHANGED", () => {
            //self variable is a workaround to access scope variable in events
            self.smRecord = self.smRowData = self.domain.getSmRecord();
            self.loadGVendor().then(() => self.changeSelectedRow());
            self.clearDone();
        });

        // this.subscribeToEventQueueService(this.domain, "SEND_QB_PREP", () => {
        //     $log.info("Broadcast for prep_querybuilder");
        //     this.domain.dispatchEvent("PREP_QUERYBUILDER", self.queryArg);
        // }); This Might be unnecessary

        self.mapSource = new DataSource ({
            "store":    this.smListGridData,
            "paginate": false
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.smListGridHelper = new GridHelper(this.tipSharedService.dataService, this.smListGridContainer, this.smListGenericName, this.smListGrid.getGridInstance());

        if (this.vari) {
            this.smListGridConfig = this.getListGridConfig();
        } else {
            this.tipSharedService.rootScope.$on('LANGUAGE_READY', () => {
                this.vari = this.dataService.returnLanguage();
                this.smListGridConfig = this.getListGridConfig();
            });
        }
        this.tipSharedService.rootScope.$on('UPDATE_LANG', () => {
            this.vari = this.dataService.returnLanguage();
            this.smListGridConfig = this.getListGridConfig();
        });
        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.dataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());
        setTimeout(() => {
            this.setPivotGridConfig();
        }, 100);
    }

    getListGridConfig() {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.smListGridContainer, true);
        gridConfig.columns = this.supplierQueryService.getSupplierQueryGridColumnsT(this.vari[0], this.userData.activateSupplierBySiteCode);
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        //gridConfig['selection'] = { mode: "multiple" };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 16
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.dataEdited = false;
            self.clearDone();
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = e.component;

            let filter = dataGrid.getCombinedFilter();
            $log.info('filter', filter);
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && self.domain.getCurrentSupplier() == null) {
                e.component.selectRowsByIndexes([0]);
                self.smRowData = e.component.getSelectedRowsData()[0];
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

                self.domain.currentGridResults = this.mapSource.store() ? (this.mapSource.store() as any)._array.slice() : [];

                if (filter || sortOptions) {
                    self.mapSource.load().then(function (items) {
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
                        setTimeout(() => {
                            self.getSrSetupRecord(self.smRowData).then(data => self.domain.setSrSetup(data));
                        }, 360);
                    }
                }
            }
        };
        gridConfig.stateStoring = this.smListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.smListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshData.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent));

        return gridConfig;
    }

    refreshData() {
        if (this.domain.query) {
            this.queryArg.autoLoad = false;
            let params = this.domain.query;
            this.loadSupplierList(params);
        }
    }

    //**Get all the data to process CA and store into domain for use in another tabs*/
    getSM(rowData) {
        //return this.supplierQueryService.getSmData(rowData); TODO: Add proper Data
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

    initUISortingOptions() { // TODO:! Implement Later
        // this.sortableOptionsSMDrawer = {
        //     "connectWith": '#SMSurveyResultsParentId .tipitem',
        //     'ui-floating': true,
        //     "stop":        (e, ui) => {
        //         var logEntry = this.adminDrawerView.map(function (i) {
        //             return i.id;
        //         }).join(', ');
        //     }
        // };
        // this.sortableOptionsCriticalView = {
        //     "connectWith": '#SMSurveyResultsParentId .tipitem',
        //     'ui-floating': true,
        //     "stop":        (e, ui) => {
        //         var logEntry = this.criticalView.map(function (i) {
        //             return i.id;
        //         }).join(', ');
        //     }
        // };
    
        // this.sortableOptionsStandardView = {
        //     "connectWith": '#SMSurveyResultsParentId .tipitem',
        //     'ui-floating': true,
        //     "stop":        (e, ui) => {
        //         var logEntry = this.standardView.map(function (i) {
        //             return i.id;
        //         }).join(', ');
        //     }
        // };
    }

    //assingViewDataSources(criticalView, quantityView, standardView, adminDrawerView) {
    assingViewDataSources(criticalView, standardView, adminDrawerView) {
        // this.assignUILayoutDataSources(criticalView);
        // this.assignUILayoutDataSources(standardView);
        // this.assignUILayoutDataSources(adminDrawerView);
    }

    loadUILayoutList() { // TODO:! Implement Later, Renamed added List
        // let params = {
        //     "loginId":      this.userData.loginId,
        //     "screenName":   'supplierQuery',
        //     "businessUnit": this.userData.businessUnit
        // };
        // super.loadUILayout(params).then(result =>{
        //     if (result && angular.isString(result.layoutObject)) {
        //         this.defaultUiFields();
        //         let uiLayoutObj = angular.fromJson(result.layoutObject);
        //         if (uiLayoutObj) {
        //             $log.info("Loading custom layout from server");
        //             let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.standardView, uiLayoutObj.adminDrawerView ]);
        //             let allDefaultElements = super.createAndLoadLookUpMap([ this.criticalView, this.standardView, this.adminDrawerView ]);
        //             if (uiLayoutObj.criticalView) {
        //                 this.criticalView = this.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
        //             }
        //             if (uiLayoutObj.standardView) {
        //                 this.standardView = this.mergeUiLayout(uiLayoutObj.standardView, this.standardView, allSavedElements, allDefaultElements);
        //             }
        //             if (uiLayoutObj.adminDrawerView) {
        //                 this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
        //             }
        //         }
        //     } else {
        //         this.defaultUiFields();
        //         if (result && result.message) {
        //             $log.warn("Error from server on uiLoad: ", result.message);
        //         }
        //     }
        //     this.assingViewDataSources(this.criticalView, this.standardView, this.adminDrawerView);
        //     let combinedArrayOfAllSection = [ this.criticalView, this.standardView, this.adminDrawerView ];
        //     this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        //     if (this.smRecord) {
        //         if (this.smRecord.smStatus && this.smRecord.smStatus !== 'NEW') {
        //             this.setScreenViewOnly();
        //         }
        //     }
        //     this.applyMenuItemAccess();
        //     this.domain.setSupplierReadOnly((this.smRecord.businessUnit == this.userData.businessUnit && this.smRecord.rstatus == 'A') ? false : true);
            
        // });
    }

    triggerDependencyChangesForQuantityViewUiFields() {
        // this.quantityView.forEach(element => {
        //     if (element.ngChangeEvent) {
        //         element.ngChangeEvent.call(this, element.bindValue, element.id);
        //     }
        // });
    }

    activate() {
        super.activate();
        this.smRecord = {};
        this.smLineItem = {};
    }

    queryData(queryParams: QueryParamsType) {
        this.loadSupplierList(queryParams.params, queryParams.querySource);
    }

    loadSupplierList(query, qsource?: QuerySourceType) {
        $log.info("loadSupplierList: " + query);
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(query);
        }
        if ( query ) {
            query.rStatus = this.addCol.active.val ? 'A' : 'I';
            this.domain.setQuery(query);
            var self = this;
            this.supplierMasterService.getSupplierListData(query)
                .subscribe(data => {
                    $log.info('Received: ', data);
                    if (data.message && !self.isMessageTypeInfo(data.message, data.messageType)) {
                        self.warningMessage = self.getVariMessage(data.message);
                        showModal( '#warningMessSupplierQuery' );
                        //this.$state.go('error', { data: data.message });
                    } else {
                        self.pivotGridConfig = {};
                        self.loadPivotGrid = false;
                        this.updatePivotDataSource();
                        self.smListGridData = data.supplierListResponseDTO;
                        self.mapSource = new DataSource({
                            "store":    this.smListGridData,
                            "paginate": false
                        });
                        if (self.smListGridData) {
                            for (var i = 0; i < self.smListGridData.length; i++) {
                                self.smListGridData[i].lastReceipt = dateToFrmtDate(self.smListGridData[i].lastReceipt);
                            }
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
                        self.loadUILayoutList();
                        setTimeout(() => {
                            self.loadPivotGrid = true;
                            self.setPivotGridConfig();
                        }, 100);
                        $log.info('loadSupplierList RESULTS: ', self.smListGridData);
                    }
                });

            // TODO:! this.sortableOptionsSMDrawer = {
            //     "connectWith": '#SMSurveyResultsParentId .tipitem',
            //     'ui-floating': true,
            //     "stop":        (e, ui) => {
            //         var logEntry = this.adminDrawerView.map(function (i) {
            //             return i.id;
            //         }).join(', ');
            //     }
            // };
            // this.sortableOptionsCriticalView = {
            //     "connectWith": '#SMSurveyResultsParentId .tipitem',
            //     'ui-floating': true,
            //     "stop":        (e, ui) => {
            //         var logEntry = this.criticalView.map(function (i) {
            //             return i.id;
            //         }).join(', ');
            //     }
            // };
            // this.sortableOptionsQuantityView = {
            //     "connectWith": '#SMSurveyResultsParentId .tipitem',
            //     'ui-floating': true,
            //     "stop":        (e, ui) => {
            //         var logEntry = this.quantityView.map(function (i) {
            //             return i.id;
            //         }).join(', ');
            //     }
            // };
            // this.sortableOptionsStandardView = {
            //     "connectWith": '#SMSurveyResultsParentId .tipitem',
            //     'ui-floating': true,
            //     "stop":        (e, ui) => {
            //         var logEntry = this.standardView.map(function (i) {
            //             return i.id;
            //         }).join(', ');
            //     }
            // };
        } else {
            this.pivotGridConfig = {};
            this.loadPivotGrid = false;
            if (this.domain.supplierList && this.domain.supplierList.length > 0) {
                this.smListGridData = this.domain.supplierList;
            } else {
                this.smListGridData = [];
            }

            this.mapSource = new DataSource({
                "store":    this.smListGridData,
                "paginate": false
            });

            if (this.smListGridData) {
                for (var i = 0; i < this.smListGridData.length; i++) {
                    this.smListGridData[i].lastReceipt = dateToFrmtDate(this.smListGridData[i].lastReceipt);
                }
                this.domain.setSupplierList(this.smListGridData);
                if (this.smListGridData.length) {
                    this.domain.setCurrentSupplier(this.domain.supplierList[0]);
                    this.domain.setSupplierSelected(true);
                } else {
                    this.domain.setCurrentSupplier('UNKNOWN');
                    this.domain.setSupplierSelected(false);
                }
            }
            //this.loadUILayoutList(); TODO:! Call Proper Func
            setTimeout(() => {
                this.loadPivotGrid = true;
                this.setPivotGridConfig();
            }, 100);
            $log.info('loadSupplierList RESULTS: ', this.smListGridData);
            if (this.domain.currentSupplier) {
                let dataGrid = this.getGridInstance();
                if ( dataGrid ) {
                    dataGrid.selectRows(this.domain.currentSupplier, false);
                }
            }
        }
    }

    getGridInstance() {
        return  this.smListGrid.getGridInstance();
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
        this.loadUILayoutList();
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
        let dataGrid = this.getGridInstance();
        dataGrid.selectRows(this.smRowData, false);
    }

    refreshList() {
        let lastQuery = this.domain.getQuery();
        if (lastQuery) {
            this.loadSupplierList(lastQuery);
        }
    }

    setPivotGridConfig(): void {
        this.pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        this.pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
    }

    buildAdditionalGridColumns() {
        let dataGrid = this.getGridInstance();
        let columns = this.supplierQueryService.getSupplierQueryGridColumnsT(this.vari[0], this.userData.activateSupplierBySiteCode);

        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.domain.currentGridResults, columns, []);
        additionalColumns = additionalColumns && additionalColumns.length > 0 ? additionalColumns : columns;
        return additionalColumns;
    }

    updatePivotDataSource() {
        this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(this.domain.currentGridResults,
            this.buildAdditionalGridColumns());
    }

    
}