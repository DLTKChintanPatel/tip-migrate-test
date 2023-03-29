// LINT_TAG 127FF7A8DA18F1B1794EE488924C753A5DEACC9307ED189507E4CD3CFBCF5C81
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import TraceableConfigurationController from '../traceableConfiguration.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick, getToolBarConfig,
    initGridStateStoring, getAllSortOptions } from '../../grid/grid.controller';
import { openAssetNumberFindForm } from '../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { runClockOn } from '../../common/sfeClock/sfeClock.controller';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import BaseComponentController from '../../baseComponent.controller';
import { DocumentViewerQueryService } from './tcList.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TraceableConfigurationService } from '../traceableConfiguration.service';
import { TraceableConfigurationDomain } from '../traceableConfiguration.domain';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { TraceableConfigurationCommonController } from '../traceableConfigurationCommon';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { AssetNumberFindFormComponent } from '../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipGridDataSource } from '../../tipBasicComponents/grid/gridDataSource.util';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { QueryBuilderQueryType, QueryParamsType, QuerySourceType } from '../../tipBasicComponents/query-builder/query-builder.types';
import DataSource from 'devextreme/data/data_source';
import { ShopFloorExecutionDomain } from '../../shopFloorExecution/shopFloorExecution.domain';

@Component({
	selector: 'tc-list',
    templateUrl: './tcList.html'
})
export class TcList extends TraceableConfigurationCommonController  implements OnInit, OnDestroy, AfterViewInit{
    tcListGridContainer: string;
    mapSource: DataSource<any, any>;
    tcListConfigGenericName: string;
    tcCompletionApprovalGridContainer: string;
    tcCompletionApprovalGridGenericName: string;
    messageDialogBoxService: any;
    isScreenViewOnly: boolean;
    needListRefresh: boolean;
    tcListGridConfig: TipGridConfig<any>;
    traceableConfigList: any[];
    addCol: any;
    queryArg: any;
    firstLoad: boolean;
    filter: any;
    sortOptions: any;
    customElementIds: any;
    tcCompletionApprovalGridConfig: TipGridConfig<any>;
  
    goingToStateParam: any;
    goingToStateWithoutSaving: string;
    alreadyWarnedForClockOn: any;

    @ViewChild('tcCompletionApprovalModal', { static: false }) tcCompletionApprovalModal: ElementRef;
    @ViewChild('shelfLifeUpdateModal', { static: false }) shelfLifeUpdateModal: ElementRef;
    @ViewChild('processReport', { static: false }) processReport: ElementRef;
    tcListGridDataSource: TipGridDataSource<any>;
    tcListGridHelper: GridHelper;
    approvalGridHelper: GridHelper;

    @ViewChild('tcListGrid') dataGrid: GridComponent;
    @ViewChild('tcCompletionApprovalGrid') approvalDataGrid: GridComponent;

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    @ViewChild(AssetNumberFindFormComponent) set AssetNumberFindFormInit(e: AssetNumberFindFormComponent) {
        this.assetNumberFindForm.componentSetter(e);
    }
    
    constructor ( public tcListService: DocumentViewerQueryService, public shopfloorexecutiondomain:ShopFloorExecutionDomain, public traceableConfigurationService: TraceableConfigurationService , public domain: TraceableConfigurationDomain , tipSharedService: TipSharedService ) {
        super( "tcList", domain, traceableConfigurationService, tipSharedService )
        this.shelfLifeUpdateModalData = {};
    }

    ngOnInit(): void {
       super.onInit();
       
       this.domain.clear();
       
       this.tcListGridContainer = this.enums.TC_LIST_GRID_CONTAINER;
       this.tcListConfigGenericName = this.enums.TC_LIST_GRID_GENERIC_NAME;
       this.tcCompletionApprovalGridContainer = this.enums.TC_LIST_GRID_CONTAINER;
       this.tcCompletionApprovalGridGenericName = this.enums.TC_LIST_GRID_GENERIC_NAME;
       this.messageDialogBoxService = this.tipSharedService.messageDialogBoxAngularService;
       let stateParams = this.tipSharedService.uiRouter.globals.params;
       if (stateParams && stateParams.accessType) {
           this.domain.accessType = stateParams.accessType;
       }

       this.isScreenViewOnly = this.domain.accessType != "E" || this.isDisabledFromSFE();
     
       this.needListRefresh = false;

       if (this.domain.tcListLoadedFromSFE != this.domain.isShopFloorTc) {
           this.domain.tcList = [];
           this.domain.tcSelectedRow = null;
           this.domain.allSelectedListRows = [];
           this.domain.currentRecordIndex = -1;
           this.domain.tcListLoadedFromSFE = this.domain.isShopFloorTc;
       }

       var self = this;

       if (!this.objectIsEmpty(this.domain.snUpperLevelFromModal)) {
           this.openTcCompletionApprovalModal();
       } else {
           this.domain.tcCompletionApprovalGridData = [];
       }

    
       this.subscribeToEventQueueService(this.domain, "OPERATION_CHANGED", (event) => {
           $log.info("getTcList OPERATION_CHANGED");
           self.getTcList();
       });

       this.traceableConfigList = [];


       if ( this.vari ) {
           //this.tcListGridConfig = this.getListGridConfig();
       } else {
           this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", (event) => {
               self.vari = self.dataService.returnLanguage();
               self.tcListGridConfig = self.getListGridConfig();
           });
   

       }
   

       if ( this.domain.isShopFloorTc ) {
        this.domain.externalDomain = this.shopfloorexecutiondomain;
        if ( this.domain.externalDomain ) {
            this.domain.externalDomain.tab = 'TC';
        }
    } else {
        this.domain.externalDomain = null;
    }

      
       this.addCol = {};
       this.addCol.active = {
           "display": 'ACTIVE',
           "val":     true
       };
       this.queryArg = {
           "queryType":    'SN_TC',
           "accessName":   '',
           "useDefault":   true,
           "loadFunction": this.getTcList,
           "autoLoad":     true,
           "ctx":          this,
           "addCol":       this.addCol
       };

      // this.loadMapSource();

       if (this.domain.externalDomain) {
           this.getTcList();
       } else if (this.domain.tcList.length && !this.domain.listRefreshForDetail) {
           this.queryArg.autoLoad = false;
           this.traceableConfigList = this.domain.tcList;
       } else if (this.domain.lastQuery) {
           this.queryArg.autoLoad = false;
           this.domain.listRefreshForDetail = false;
           this.getTcList(this.domain.lastQuery);
       } else {
           this.domain.listRefreshForDetail = false;
       }

       this.subscribeToEventQueueService(this.domain, "SEND_QB_PREP", (event) => {
           $log.info("Broadcast for prep_querybuilder")
           this.domain.dispatchEvent("PREP_QUERYBUILDER", self.queryArg);
       });
       this.activate();
       this.getSnSetup().then(() => {
           this.getCustomElementIdsFromUIConfig();
       });
       this.getSnPwadmin();
       if (this.domain.gridSettings == undefined || this.domain.gridSettings == null) {
           this.domain.gridSettings = {};
       }
       this.firstLoad = true;
       this.sortOptions = null;
       this.filter = null;
    }
    ngOnDestroy(): void {
       super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.tcListGridHelper = new GridHelper(this.dataService, this.tcListGridContainer, this.tcListConfigGenericName, this.dataGrid.getGridInstance());
        this.approvalGridHelper = new GridHelper(this.dataService, this.tcCompletionApprovalGridContainer, this.tcCompletionApprovalGridGenericName, this.approvalDataGrid.getGridInstance());
        this.tcListGridDataSource = new TipGridDataSource(
            this.domain.getOriginalTcListGridResults.bind(this.domain),
            this.domain.getCurrentTcListGridResults.bind(this.domain),
            this.domain.getSelectedListRow.bind(this.domain),
            this.domain.getSelectedRowIndex.bind(this.domain),
            this.domain.setCurrentTcListGridResults.bind(this.domain),
            this.domain.setSelectedListRow.bind(this.domain),
            this.domain.setSelectedRowIndex.bind(this.domain),
        );
        this.loadMapSource();
        this.tcListGridConfig = this.getListGridConfig();
    }
   

    loadMapSource() {
        if (!this.domain.tcList) {
            this.domain.tcList = [];
        }
        this.tcListGridDataSource.refreshMapSource();
        // this.mapSource = new DataSource({
        //     "store":    this.domain.tcList.slice(),
        //     "paginate": false
        // });
        this.domain.currentGridResults = this.tcListGridDataSource.getStoredArrayInMapSource();
    }

    // Navigation
    prevRecord () {
        $log.info( 'prevRecord' );
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0 ) {
            this.domain.currentRecordIndex--;
            this.loadChangedTcRecord();
        }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1 ) {
            this.domain.currentRecordIndex++;
            this.loadChangedTcRecord();
        }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
            this.domain.currentRecordIndex = 0;
            this.loadChangedTcRecord();
        }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.loadChangedTcRecord();
        }
    }

    allowPrev() {
        return this.domain.currentGridResults && this.domain.currentGridResults.length > 1
            && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return this.domain.currentGridResults && this.domain.currentGridResults.length > 1
            && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1;
    }

    loadChangedTcRecord() {
        this.domain.tcSelectedRow = this.domain.currentGridResults[this.domain.currentRecordIndex];
        this.domain.partNumberList = [];
        this.domain.partList = [];
        this.domain.partNumberList.push(this.domain.tcSelectedRow.ulPartNumber);
        this.domain.partList.push({
            "partNo":   this.domain.tcSelectedRow.ulPartNumber,
            "ulsn":     this.domain.tcSelectedRow.ulsn,
            "ulRev":    this.domain.tcSelectedRow.ulRev,
            "partDesc": this.domain.tcSelectedRow.partDescription
        });
        this.changeSelectedRow();
    }

    changeSelectedRow () {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.tcSelectedRow], false).then(()=>{
            setTimeout(()=> {
                GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, this.domain.tcSelectedRow);
            }, 100);
        });
    }

    getListGridConfig () {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.tcListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.tcListService.getTcListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig['paging'] = {
            "enabled":  false,
            "pageSize": 7
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady( e );

            // if (self.domain.tcList && self.domain.tcList.length > 0 && self.firstLoad) {
            //     self.firstLoad = false;
            //     if (!lodash.isEqual(self.domain.gridSettings, {})) {
            //         self.domain.gridSettings.selectedRowKeys = [];
            //         e.component.state(self.domain.gridSettings);
            //     }

            //     if (this.domain.allSelectedListRows.length == 0) {
            //         if (this.domain.currentRecordIndex == -1) {
            //             this.domain.currentRecordIndex = 0;
            //         }
            //         this.domain.tcSelectedRow = this.domain.currentGridResults[this.domain.currentRecordIndex];
            //         this.domain.partNumberList = [];
            //         this.domain.partList = [];
            //         if (this.domain.tcSelectedRow) {
            //             this.domain.partNumberList.push(this.domain.tcSelectedRow.ulPartNumber);
            //             this.domain.partList.push({
            //                 "partNo":   this.domain.tcSelectedRow.ulPartNumber,
            //                 "ulsn":     this.domain.tcSelectedRow.ulsn,
            //                 "ulRev":    this.domain.tcSelectedRow.ulRev,
            //                 "partDesc": this.domain.tcSelectedRow.partDescription
            //             });
            //         }
            //         this.changeSelectedRow();
            //     } else {
            //         e.component.selectRows(this.domain.allSelectedListRows, false);
            //     }
            // }

            // self.domain.allSelectedListRows = e.component.getSelectedRowsData();

            // self.mapSource.filter(self.filter ? self.filter : null);
            // self.mapSource.sort(self.sortOptions ? self.sortOptions : null);
            // let newFilter = e.component.getCombinedFilter();
            // let newSortOptions = getAllSortOptions(e.component);

            // let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

            // if (isFilterOrSortChanged) {
            //     self.filter = newFilter;
            //     self.sortOptions = newSortOptions;
            //     self.mapSource.filter(self.filter ? self.filter : null);
            //     self.mapSource.sort(self.sortOptions ? self.sortOptions : null);
            //     self.domain.currentGridResults = self.mapSource.store()._array.slice();

            //     if (self.filter || self.sortOptions) {
            //         self.mapSource.load().done((items) => {
            //             $log.info('My filtered datasource', items);
            //             self.domain.currentGridResults = items;
            //             self.setRecordAfterSortOrFilterChanged();
            //         });
            //     } else {
            //         self.setRecordAfterSortOrFilterChanged();
            //     }
            // }
            // self.domain.gridSettings = e.component.state();
            // e.component.endUpdate();

           
          
           
            this.tcListGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.tcListGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.setRecordAfterSortOrFilterChanged.bind(this)
            });
            e.component.endUpdate();
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.key) {
                if (gridDoubleClick(e)) {
                    this.navigateDetailsPage();
                } else {
                    this.domain.partNumberList = [];
                    this.domain.partList = [];
                    self.domain.tcSelectedRow = e.key;
                    this.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.tcSelectedRow);
                    this.domain.partNumberList.push( e.key.ulPartNumber );
                    this.domain.partList.push({
                        "partNo":   e.key.ulPartNumber,
                        "ulsn":     e.key.ulsn,
                        "ulRev":    e.key.ulRev,
                        "partDesc": e.key.partDescription
                    });
                    e.component.selectRows(e.key, true);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            self.domain.allSelectedListRows = e.selectedRowsData;
            if (e.selectedRowsData.length > 0) {
                self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
                self.domain.tcSelectedRow = self.domain.currentGridResults[self.domain.currentRecordIndex];
            } else {
                self.domain.tcSelectedRow = null;
                self.domain.currentRecordIndex = -1;
            }
        };

        gridConfig.stateStoring = this.tcListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.tcListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeRowAfterInitialization(e){
     if (this.domain.allSelectedListRows.length == 0) {
                    if (this.domain.currentRecordIndex == -1) {
                        this.domain.currentRecordIndex = 0;
                    }
                    this.domain.tcSelectedRow = this.domain.currentGridResults[this.domain.currentRecordIndex];
                    this.domain.partNumberList = [];
                    this.domain.partList = [];
                    if (this.domain.tcSelectedRow) {
                        this.domain.partNumberList.push(this.domain.tcSelectedRow.ulPartNumber);
                        this.domain.partList.push({
                            "partNo":   this.domain.tcSelectedRow.ulPartNumber,
                            "ulsn":     this.domain.tcSelectedRow.ulsn,
                            "ulRev":    this.domain.tcSelectedRow.ulRev,
                            "partDesc": this.domain.tcSelectedRow.partDescription
                        });
                    }
                    this.changeSelectedRow();
                } else {
                    e.component.selectRows(this.domain.allSelectedListRows, false);
                }
            

            this.domain.allSelectedListRows = e.component.getSelectedRowsData();
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(this.domain.tcSelectedRow);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.loadChangedTcRecord();
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }

    queryData(queryParams: QueryParamsType) {
        this.getTcList(queryParams.params);
    }
    getTcList(params?:QueryBuilderQueryType, qsource?:QuerySourceType) {
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        if (qsource == 'QF' || qsource == 'QB') {
            this.clearGridSelection();
        }
        if (this.domain.externalDomain) {
            if (this.domain.externalDomain.selectedWorkOrderData) {
                let wparams = {
                    "workOrder":    this.domain.externalDomain.selectedWorkOrderData.workOrder,
                    "businessUnit": this.userData.businessUnit
                };
                this.tcListService.getTraceableConfigList(wparams).subscribe(data => {
                    this.domain.tcSelectedRow = null;
                    this.domain.allSelectedListRows = [];
                    this.domain.currentRecordIndex = -1;
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        //angular.element('#warningMessageTcList').modal('show');
                        this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage,this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.domain.tcList = [];
                        this.loadMapSource();
                    } else {
                        this.domain.tcList = data.tcList;
                        this.domain.tcSelectedRow = null;
                        this.domain.allSelectedListRows = [];
                        this.domain.currentRecordIndex = -1;
                        this.firstLoad = true;
                        this.loadMapSource();
                        //this.dataGrid.getGridInstance().refresh();
                    }
                });
            }
        } else {
            this.domain.lastQuery = params;
            if (params) {
                params.rStatus = this.addCol.active.val ? 'A' : 'D';
                this.tcListService.queryTraceableList(params).subscribe(data => {
                    let message = data.message;
                    if (message && !this.isMessageTypeInfo(message, data.messageType)) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage,this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.tcList = data.tcList;
                        this.domain.tcSelectedRow = null;
                        this.domain.allSelectedListRows = [];
                        this.domain.currentRecordIndex = -1;
                        this.firstLoad = true;
                        this.loadMapSource();
                    }
                });
            }
        }
    }

    navigateDetailsPage() {
        if (this.domain.isShopFloorTc ) {
            this.tipSharedService.uiRouter.stateService.go( 'app.shopfloorexecution.sfetraceableconfiguration.sfetcdetail' );
        } else {
            this.tipSharedService.uiRouter.stateService.go( 'app.traceableconfiguration.tcdetail' );
        }
    }

    // constructDownloadForm() {
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + "tc/get" + "ConfigurationOrHistoryReport";
    //     var form = document.createElement("form");
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     this.addFieldsToDownloadForm(form);

    //     document.body.appendChild(form);

    //     return form;
    // }

    // addFieldsToDownloadForm(form) {
    //     let params = this.prepParamsForReport();

    //     Object.keys(params).forEach(function (key) {
    //         var value = params[key];

    //         var hiddenField = document.createElement("input");
    //         hiddenField.setAttribute("type", "hidden");
    //         hiddenField.setAttribute("name", key);
    //         hiddenField.setAttribute("value", value);

    //         form.appendChild(hiddenField);
    //     });
    // }

    massCompletionClicked() {
        let message = this.getVariMessage("CREATE_LIST_OF_TRACEABLE_CONFIGURATIONS_ELIGIBLE_FOR_COMPLETION_APPROVAL");
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OKCANCEL).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                this.openTcCompletionApprovalModal();
            }
        });
    }

    openTcCompletionApprovalModal() {
        this.tcCompletionApprovalGridConfig = this.getTcCompletionApprovalGridConfig();

        if (!this.objectIsEmpty(this.domain.snUpperLevelFromModal)) {
            if (this.domain.tcCompletionApprovalGridData && this.domain.tcCompletionApprovalGridData.length > 0) {
                let index = this.domain.tcCompletionApprovalGridData.findIndex(row =>
                    row.ulsn == this.domain.snUpperLevelFromModal.ulsn );
                if (index > -1) {
                    if (this.domain.tcCompletionApprovalGridData[index].passFail == "FAIL") {
                        this.domain.tcCompletionApprovalGridData[index].passFail = null;
                    }
                    this.domain.tcCompletionApprovalGridData[index].deviceApproved = this.domain.snUpperLevelFromModal.deviceApproved;
                    this.domain.tcCompletionApprovalGridData[index].isConfigComplete = this.domain.snUpperLevelFromModal.isConfigComplete;
                }
                this.domain.snUpperLevelFromModal = {};
            }
        } else {
            this.getTcCompletionApprovalGridData();
        }

        ($(this.tcCompletionApprovalModal.nativeElement) as any).modal('show');
    }

    getTcCompletionApprovalGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.tcCompletionApprovalGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.tcListService.getTcCompletionApprovalGridColumns(this.vari[0], this);
        gridConfig.columnAutoWidth = true;
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.scrolling.rowRenderingMode = 'virtual';
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info("TC Mass Completeion onContentReady");
            superOnContentReady(e);
        };

        gridConfig.stateStoring = this.approvalGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.approvalGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getTcCompletionApprovalGridData() {
        let snUpperLevelPkList = [ ...new Set(this.domain.allSelectedListRows.map(row => row.snUpperLevelPk)) ];

        let params = {
            "businessUnit":       this.userData.businessUnit,
            "snUpperLevelPkList": snUpperLevelPkList
        };

        this.tcListService.getTcCompletionApprovalRecords(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.tcCompletionApprovalGridData = data.snUpperLevelHistList ?  data.snUpperLevelHistList : [];
            }
        });
    }

    massCompleteEnabled() {
        return this.domain.tcCompletionApprovalGridData.filter(row => row.isConfigComplete == 'F').length > 0;
    }

    massApproveEnabled() {
        return this.domain.tcCompletionApprovalGridData.filter(row => row.deviceApproved == 'F').length > 0;
    }

    massApproveClicked() {
        let message = this.getVariMessage("ALL_ELIGIBLE_TC_NOT_APPROVED_WILL_BE_APPROVED_UPON_SUCCESSFUL_VALIDATION");
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.clearPassFailColumn();
                this.massApprove();
            }
        });
    }

    massApprove() {
        if (this.domain.tcCompletionApprovalGridData && this.domain.tcCompletionApprovalGridData.length > 0) {
            let tcToApproveList = [];
            this.domain.tcCompletionApprovalGridData.forEach(record => {
                if (record.deviceApproved != 'T') {
                    tcToApproveList.push({
                        "loginId":             this.userData.loginId,
                        "businessUnit":        this.userData.businessUnit,
                        "masterBusinessUnit":  this.userData.masterBusinessUnit,
                        "orderNum":            record.workOrder,
                        "partNumber":          record.ulPartNumber,
                        "serialNumber":        record.ulSerialNumber,
                        "dateCode":            record.ulDateCode,
                        "heatCode":            record.ulHeatCode,
                        "lotCode":             record.ulLotCode,
                        "traceCode":           record.ulTraceCode,
                        "inventoryItemNumber": record.inventoryItemNumber,
                        "checkException":      true,
                        "isSerialised":        record.ulSerialNumber ? true : false,
                        "ulsn":                record.ulsn
                    });
                }
            });
            let params = {
                "deviceApprovalListToApprove": tcToApproveList,
                "businessUnit":                this.userData.businessUnit
            };
            this.tcListService.massApproveTc(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.tcApproveList && data.tcApproveList.length > 0) {
                        this.needListRefresh = true;
                        let message = this.getVariMessage("APPROVAL_FUNCTION_COMPLETE_PLEASE_REVIEW_ANY_TC_NOT_APPROVED_INDIVIDUALLY");
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        data.tcApproveList.forEach(record => {
                            let index = this.domain.tcCompletionApprovalGridData.findIndex(row => row.ulsn == record.ulsn);
                            if (index > -1) {
                                if (record.passed) {
                                    this.domain.tcCompletionApprovalGridData[index].passFail = "PASS";
                                    this.domain.tcCompletionApprovalGridData[index].deviceApproved = "T";
                                } else {
                                    this.domain.tcCompletionApprovalGridData[index].passFail = "FAIL";
                                }
                            }
                        });
                    }
                }
            });
        }
    }

    massCompleteClicked() {
        let message = this.getVariMessage("ALL_ELIGIBLE_TC_NOT_COMPLETE_WILL_COMPLETE_UPON_SUCCESSFUL_VALIDATION");
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.clearPassFailColumn();
                this.massComplete();
            }
        });
    }

    massComplete() {
        if (this.domain.tcCompletionApprovalGridData && this.domain.tcCompletionApprovalGridData.length > 0) {
            let tcToCompleteList = [];
            let validationPromises = [];
            let listToComplete = this.domain.tcCompletionApprovalGridData.filter(row => row.isConfigComplete != 'T');

            this.getLowerLevelListForMassCompleteTc(listToComplete).then(() => {
                listToComplete.forEach(record => {
                    validationPromises.push(this.completeValidations(this, record, true, false).then( e => {
                        if (e) {
                            tcToCompleteList.push(record);
                        } else {
                            record.passFail = "FAIL";
                        }
                    }));
                });
                Promise.all(validationPromises).then(() => {
                    let params = {
                        "upperLevelListToComplete": tcToCompleteList,
                        "customElementIds":         this.customElementIds,
                        "snSetupSn":                this.domain.snSetup.snsetupSn,
                        "businessUnit":             this.userData.businessUnit
                    };
                    this.tcListService.massCompleteTc(params).subscribe(data => {
                        if (data.message) {
                            this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            if (data.tcApproveList && data.tcApproveList.length > 0) {
                                this.needListRefresh = true;
                                let message = this.getVariMessage("COMPLETION_FUNCTION_COMPLETE_PLEASE_REVIEW_ANY_TC_NOT_COMPLETE_INDIVIDUALLY");
                                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                data.tcApproveList.forEach(record => {
                                    let index = this.domain.tcCompletionApprovalGridData.findIndex(row => row.ulsn == record.ulsn);
                                    if (index > -1) {
                                        if (record.passed) {
                                            this.domain.tcCompletionApprovalGridData[index].passFail = "PASS";
                                            this.domain.tcCompletionApprovalGridData[index].isConfigComplete = "T";
                                        } else {
                                            this.domain.tcCompletionApprovalGridData[index].passFail = "FAIL";
                                        }
                                    }
                                });
                                let passedTcToCompleteList = tcToCompleteList.filter(item => (item.passFail == "PASS" && item.isConfigComplete == "T"));
                                if (passedTcToCompleteList.length > 0 && this.isTcCompleteListTraceByInventory(passedTcToCompleteList[0].snUpperLevelPk)) {
                                    this.triggerShelfLifeUpdateFromTcList(passedTcToCompleteList);
                                }
                            }
                        }
                    });
                });
            });
        }
    }

    getLowerLevelListForMassCompleteTc(listToComplete) {
        let params = {
            "ulsnList":     listToComplete.map(row => row.ulsn),
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.tcListService.getLowerLevelListByUlsnList(params)).then(data =>{
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.tcDetailListForUpperLevel && data.tcDetailListForUpperLevel.length > 0) {
                this.domain.tcDetailListForUpperLevel = data.tcDetailListForUpperLevel;
            }
        });
    }

    getTcLowerLevelListForUpperLevel(ulsn) {
        let index = this.domain.tcDetailListForUpperLevel.findIndex(row => row.snUpperLevel.ulsn == ulsn);
        if (index > -1) {
            return this.domain.tcDetailListForUpperLevel[index].lowerConfigurationList ? this.domain.tcDetailListForUpperLevel[index].lowerConfigurationList : [];
        } else {
            return [];
        }
    }

    clearPassFailColumn() {
        this.domain.tcCompletionApprovalGridData.forEach(record => {
            record.passFail = null;
        });
    }

    tcCompletionApprovalModalOkClicked() {
        if (this.needListRefresh) {
            this.needListRefresh = false;
            this.getTcList(this.domain.lastQuery);
        }
    }

    disableMassCompletion() {
        return (this.isScreenViewOnly || this.isNullOrUndefined(this.domain.allSelectedListRows) || this.domain.allSelectedListRows.length == 0
            || !this.enableMassCompletionBasedOnPartNumAndTraceByInventory()
            || (!this.domain.tcSelectedRow || this.domain.tcSelectedRow.rstatus == 'D'));
    }

    enableMassCompletionBasedOnPartNumAndTraceByInventory() {
        let partNumberAndTraceByInventory = this.getPartNumberAndTraceByInventorySetFromSelectedUpperLevels();
        let partNumberSet = partNumberAndTraceByInventory.partNumberSet;
        let traceByInventorySet = partNumberAndTraceByInventory.traceByInventorySet;
        return this.isMixedPartAndAllNotTraceByInventory(partNumberSet, traceByInventorySet);
    }

    getPartNumberAndTraceByInventorySetFromSelectedUpperLevels() {
        let partNumberSet = new Set();
        let traceByInventorySet = new Set();
        if (!isNullOrUndefined(this.domain.allSelectedListRows)) {
            this.domain.allSelectedListRows.forEach(item => {
                partNumberSet.add(item.ulPartNumber);
                traceByInventorySet.add(item.traceByInventoryItemNumber ? item.traceByInventoryItemNumber : "F");
            });
        }
        return {
            "partNumberSet":       partNumberSet,
            "traceByInventorySet": traceByInventorySet
        };
    }

    isMixedPartAndAllNotTraceByInventory(partNumberSet, traceByInventorySet) {
        let hasFalseTraceByInv = traceByInventorySet.has("F");
        return partNumberSet.size == 1 || (partNumberSet.size > 1 && traceByInventorySet.size == 1 && hasFalseTraceByInv);
    }

    isTcCompleteListTraceByInventory(snUpperLevelPk) {
        let traceByInventory = false;
        this.domain.allSelectedListRows.forEach(item => {
            if (item.snUpperLevelPk == snUpperLevelPk) {
                traceByInventory = item.traceByInventoryItemNumber == "T";
            }
        });
        return traceByInventory;
    }

    openAssetNumberFindForm() {
        let gtData = {
            "gtype":     this.imSetup.gtype,
            "stockRoom": this.imSetup.stockRoom,
            "readOnly":  false
        };
        this.findFormLoaded.assetNumber = true;
        setTimeout(() => {
            //openAssetNumberFindForm(this, false, gtData);
            //angular.element('#assetNumberQuery').modal('show');
            // angular.element('#assetNumberQuery').on('hide.bs.modal', () => {
            //     angular.element('#assetNumberQuery').on('hide.bs.modal', () => {
            //     });
            // });

            this.assetNumberFindForm.loadComponent().then(element=>{
                element.showFindForm(false, gtData)
            })
        }, 0);
    }

    assetNumberFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows[0].toolNum) {
            this.shelfLifeUpdateModalData.toolNum = selectedRows[0].toolNum;
        }
       
    }

    clearGridSelection() {
        this.domain.tcSelectedRow = null;
        this.domain.currentRecordIndex = -1;
        this.domain.allSelectedListRows = [];
        let dataGrid = this.dataGrid.getGridInstance();
        let keys = dataGrid.getSelectedRowKeys();
        dataGrid.deselectRows(keys);
    }
    

    // cleanup ( eventType, transitionInfo ) {
    //     $log.info( "cleanup eventType =" + eventType );
    //     var doLogout = true;
    //     switch ( eventType ) {
    //         case "stateChange":
    //             this.goingToStateWithoutSaving = transitionInfo.goingToState;
    //             this.goingToStateParam = transitionInfo.goingToStateParams;
    //             if (transitionInfo && this.domain.isShopFloorTc &&
    //             !this.alreadyWarnedForClockOn &&
    //             (this.goingToStateWithoutSaving.includes("app.shopfloorexecution.sfetraceableconfiguration"))) {
    //                 if (this.userData.businessUnitObj.gBusinessUnitExt.sfeClockOnAutoPrompt === "T" && !this.isDisabledFromSFE()) {
    //                     runClockOn( this.userData.loginId, this.domain.externalDomain, this).then( result => {
    //                         if (result.lessSerialValidationFailed) {
    //                             return;
    //                         }
    //                         this.alreadyWarnedForClockOn = true;
    //                         if ( result.clockedOn ) {
    //                             this.getClockState();
    //                         }
    //                         setTimeout(() => {
    //                             this.tipSharedService.uiRouter.stateService.go(this.goingToStateWithoutSaving, this.goingToStateParam);
    //                         }, 100);
    //                     });
    //                     transitionInfo.preventDefault();
    //                 }
    //                 break;
    //             } else {
    //                 super.cleanup();
    //                 doLogout = false;
    //             }
    //             break;
    //         case "tip:download":
    //             doLogout = false;
    //             break;
    //         case "unloadHandler":
    //             super.cleanup("unloadHandler");
    //             break;
    //         case "tip:logout":
    //             super.cleanup();
    //             doLogout = false;
    //             break;
    //     }
    //     return doLogout;
    // }

    getCustomElementIdsFromUIConfig() {
        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   "tcDetail",
            "typeCode":     "SN",
            "typeRev":      this.domain.snSetup.snsetupSn,
            "businessUnit": this.userData.businessUnit
        };
        return super.loadUILayout(params).then((result:any) => {
            if (result & result.mesasge) {
                this.messageDialogBoxService.show(this.getVariMessage(result.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (result && lodash.isString(result.layoutObject)) {
                this.customElementIds = [];
                let uiLayoutObj = JSON.parse(result.layoutObject);
                if (uiLayoutObj) {
                    uiLayoutObj.lowerLevelView.forEach(item => {
                        if (item.isCustomElement) {
                            this.customElementIds.push(item.id);
                        }
                    });
                    uiLayoutObj.upperLevelView.forEach(item => {
                        if (item.isCustomElement) {
                            this.customElementIds.push(item.id);
                        }
                    });
                }
            }
        });
    }
}


