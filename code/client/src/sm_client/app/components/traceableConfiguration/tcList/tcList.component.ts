'use strict';
import lodash from 'lodash';
import { AfterViewInit, ChangeDetectionStrategy, Component, effect, ElementRef, OnDestroy, OnInit, signal, viewChild } from '@angular/core';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DocumentViewerQueryService } from './tcList.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TraceableConfigurationService } from '../traceableConfiguration.service';
import { TraceableConfigurationDomain } from '../traceableConfiguration.domain';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TraceableConfigurationCommonController } from '../traceableConfigurationCommon';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { isNullOrUndefined, isNullOrUndefinedOrOnlySpaces, isObjectNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { AssetNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { QueryBuilderQueryType, QueryParamsType, QuerySourceType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import DataSource from 'devextreme/data/data_source';
import { ShopFloorExecutionDomain } from '../../shopFloorExecution/shopFloorExecution.domain';
import { hideModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { TipSfeClockComponent } from 'src/sm_client/app/components/common/tipSfeClockAngular/tipSfeClock.component';
import { SnUpperLevelDTO } from 'src/sm_client/app/common/dataservice/dto/snUpperLevelDTO.model';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
	selector: 'tc-list',
    templateUrl: './tcList.html',
    standalone: true,
    imports: [
    QueryBuilderComponent,
    TipDateFieldComponent,
    FormsModule,
    CommonModule,
    GridComponent,
    PartNumberFindFormComponent,
    AssetNumberFindFormComponent
  ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class TcList extends TraceableConfigurationCommonController  implements OnInit, OnDestroy, AfterViewInit{
    tcListGridContainer: string;
    mapSource: DataSource<any, any>;
    tcListConfigGenericName: string;
    tcCompletionApprovalGridContainer: string;
    tcCompletionApprovalGridGenericName: string;
    messageDialogBoxService: MessageDialogBoxService;
    isScreenViewOnly = signal<boolean>(false);
    needListRefresh: boolean;
    tcListGridConfig = signal<TipGridConfig<any> | null>(null);
    traceableConfigList: any[];
    addCol: any;
    queryArg: any;
    firstLoad: boolean = true;  // Regular property - not used in template
    filter: any;
    sortOptions: any;
    customElementIds: any;
    tcCompletionApprovalGridConfig = signal<TipGridConfig<any> | null>(null);
    goingToStateParam: any;
    goingToStateWithoutSaving: string;
    alreadyWarnedForClockOn: any;
    tipSfeClockComponent: TipSfeClockComponent;

    tcCompletionApprovalModal = viewChild<ElementRef>('tcCompletionApprovalModal');
    shelfLifeUpdateModal = viewChild<ElementRef>('shelfLifeUpdateModal');
    processReportModal = viewChild<ElementRef>('processReportModalEl');
    partNumberFindFormComponent = viewChild<PartNumberFindFormComponent>(PartNumberFindFormComponent);
    tcListGridDataSource: TipGridDataSource<SnUpperLevelDTO>;
    tcListGridHelper = signal<GridHelper | null>(null);
    approvalGridHelper: GridHelper;

    dataGrid = viewChild.required<GridComponent>('tcListGrid');
    approvalDataGrid = viewChild.required<GridComponent>('tcCompletionApprovalGrid');

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    assetNumberFindFormComponent = viewChild<AssetNumberFindFormComponent>(AssetNumberFindFormComponent);

    constructor ( public tcListService: DocumentViewerQueryService, public sfeDomain: ShopFloorExecutionDomain,
        public traceableConfigurationService: TraceableConfigurationService, public domain: TraceableConfigurationDomain,
        tipSharedService: TipSharedService, protected router: Router ) {
        super( "tcList", domain, traceableConfigurationService, tipSharedService, router )
        this.shelfLifeUpdateModalData.set({});

        effect(() => {
            const component = this.partNumberFindFormComponent();
            if (component) {
                this.domain.partNumberFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.assetNumberFindFormComponent();
            if (component) {
                this.assetNumberFindForm.componentSetter(component);
            }
        });
    }


    ngOnInit(): void {
        super.onInit();

        this.domain.clear();

       this.tcListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.TC_LIST_GRID_CONTAINER;
       this.tcListConfigGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.TC_LIST_GRID_GENERIC_NAME;
       this.tcCompletionApprovalGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.TC_LIST_GRID_CONTAINER;
       this.tcCompletionApprovalGridGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.TC_LIST_GRID_GENERIC_NAME;
       this.tcListGridConfig.set(GridComponent.getGridDefaultConfig(this.tcListGridContainer));
       this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
       let stateParams = this.tipSharedService.navigationService.getCurrentParams();
       this.domain.accessType.set(
           stateParams?.accessType
           ?? this.userData?.menuAccessMap?.SNfrmSnConfiguration5?.accessType
           ?? 'V'
       );

       // Store stateToReturn for Done button (Test/Inspection, Receiving Inspection, IP Inspection)
       if (stateParams && stateParams.stateToReturn) {
           this.domain.stateToReturn = stateParams.stateToReturn;
       }

       this.isScreenViewOnly.set(this.domain.accessType() != "E" || this.isDisabledFromSFE());

       this.needListRefresh = false;

       if (this.domain.tcListLoadedFromSFE != this.domain.isShopFloorTc()) {
           this.domain.tcList.set([]);
           this.domain.tcSelectedRow = {};
           this.domain.allSelectedListRows = [];
           this.domain.currentRecordIndex = -1;
           this.domain.tcListLoadedFromSFE = this.domain.isShopFloorTc();
       }

       var self = this;

       if (!objectIsEmpty(this.domain.snUpperLevelFromModal)) {
           this.openTcCompletionApprovalModal();
       } else {
           this.domain.tcCompletionApprovalGridData.set([]);
       }


       this.subscribeToEventQueueService(this.sfeDomain, "OPERATION_CHANGED", (event) => {
           self.getTcList();
       });

       this.traceableConfigList = [];

       if (isObjectNullOrEmpty(this.lang())) {
           this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", (event) => {
               self.tcListGridConfig.set(self.getListGridConfig());
           });
       }

       if ( this.domain.isShopFloorTc() ) {
        this.domain.externalDomain = this.sfeDomain;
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
       } else if (this.domain.tcList().length && !this.domain.listRefreshForDetail) {
           this.queryArg.autoLoad = false;
           this.traceableConfigList = this.domain.tcList();
       } else if (this.domain.lastQuery) {
           this.queryArg.autoLoad = false;
           this.domain.listRefreshForDetail = false;
           this.getTcList(this.domain.lastQuery);
       } else {
           this.domain.listRefreshForDetail = false;
       }

       this.subscribeToEventQueueService(this.domain, "SEND_QB_PREP", (event) => {
           this.domain.dispatchEvent("PREP_QUERYBUILDER", self.queryArg);
       });
       this.activate();
       this.getSnSetup().then(() => {
           this.getCustomElementIdsFromUIConfig();
       });
       this.getSnPwadmin();
       if (isNullOrUndefined(this.domain.getListGridSetting())) {
           this.domain.setListGridSetting({});
       }
       this.firstLoad = true;
       this.sortOptions = null;
       this.filter = null;
    }
    ngOnDestroy(): void {
       super.onDestroy();
    }
    ngAfterViewInit(): void {
        const dataGrid = this.dataGrid();
        const approvalGrid = this.approvalDataGrid();
        this.tcListGridHelper.set(new GridHelper(this.angularDataService, this.tcListGridContainer, this.tcListConfigGenericName, dataGrid.getGridInstance()));
        this.approvalGridHelper = new GridHelper(this.angularDataService, this.tcCompletionApprovalGridContainer, this.tcCompletionApprovalGridGenericName, approvalGrid.getGridInstance());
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
        this.tcListGridConfig.set(this.getListGridConfig());
        if(this.domain.currentGridResults.length > 0) {
            this.checkRecordLockStatus(this.domain.currentGridResults[this.domain.currentRecordIndex].ulsn);
        }
    }

    loadMapSource() {
        if (!this.tcListGridDataSource) return;
        if (! this.domain.tcList()) {
            this.domain.tcList.set([]);
        }
        this.tcListGridDataSource.refreshMapSource();
        this.domain.currentGridResults = this.tcListGridDataSource.getStoredArrayInMapSource();
    }

    // Helper method for updating processReport signal
    updateProcessReport(updates: Partial<any>) {
        this.processReport.update(current => ({...current, ...updates}));
    }

    // Helper method for updating processReport signal with callback
    updateProcessReportAndCallback(updates: Partial<any>, callback: () => void) {
        this.processReport.update(current => ({...current, ...updates}));
        callback();
    }

    // Helper method for updating shelfLifeUpdateModalData signal
    updateShelfLifeUpdateModalData(updates: Partial<any>) {
        this.shelfLifeUpdateModalData.update(current => ({...current, ...updates}));
    }

    // Navigation
    prevRecord () {
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0 ) {
            this.domain.currentRecordIndex--;
            this.loadChangedTcRecord();
        }
    }

    nextRecord () {
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1 ) {
            this.domain.currentRecordIndex++;
            this.loadChangedTcRecord();
        }
    }

    firstRecord () {
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
            this.domain.currentRecordIndex = 0;
            this.loadChangedTcRecord();
        }
    }

    lastRecord () {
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
        this.domain.partList.set([]);
        this.domain.partNumberList.push(this.domain.tcSelectedRow.ulPartNumber);
        this.domain.partList.update(arr => [...arr, {
            "partNo":   this.domain.tcSelectedRow.ulPartNumber,
            "ulsn":     this.domain.tcSelectedRow.ulsn,
            "ulRev":    this.domain.tcSelectedRow.ulRev,
            "partDesc": this.domain.tcSelectedRow.partDescription
        }]);
        this.changeSelectedRow();
    }

    changeSelectedRow () {
        let dataGrid = this.dataGrid().getGridInstance();
        setTimeout(() => {
            dataGrid.selectRows([this.domain.tcSelectedRow], false).then(() => {
                GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, this.domain.tcSelectedRow);
            });
        }, 0)
    }

    getListGridConfig () {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.tcListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.tcListService.getTcListGridColumns( this.lang() );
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

            if (self.domain.tcList() && self.domain.tcList().length > 0 && self.firstLoad) {
                self.firstLoad = false;
                if (!lodash.isEqual(self.domain.listGridSettings, {})) {
                    self.domain.listGridSettings.selectedRowKeys = [];
                    e.component.state(self.domain.listGridSettings);
                }

                if (this.domain.allSelectedListRows.length == 0) {
                    if (this.domain.currentRecordIndex == -1) {
                        this.domain.currentRecordIndex = 0;
                    }
                    this.domain.tcSelectedRow = this.domain.currentGridResults[this.domain.currentRecordIndex];
                    this.domain.partNumberList = [];
                    this.domain.partList.set([]);
                    if (this.domain.tcSelectedRow) {
                        this.domain.partNumberList.push(this.domain.tcSelectedRow.ulPartNumber);
                        this.domain.partList.update(arr => [...arr, {
                            "partNo":   this.domain.tcSelectedRow.ulPartNumber,
                            "ulsn":     this.domain.tcSelectedRow.ulsn,
                            "ulRev":    this.domain.tcSelectedRow.ulRev,
                            "partDesc": this.domain.tcSelectedRow.partDescription
                        }]);
                    }
                    this.changeSelectedRow();
                } else {
                    e.component.selectRows(this.domain.allSelectedListRows, false);
                }
            }

            self.domain.allSelectedListRows = e.component.getSelectedRowsData();
            this.tcListGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.setRecordAfterSortOrFilterChanged.bind(this),
            });
            e.component.endUpdate();
            this.tcListGridDataSource.storeState(e.component, this.domain.setListGridSetting.bind(this.domain));
            this.focusElementById("barCodeInput", 0);
        };

        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.key) {
                if (gridDoubleClick(e)) {
                    this.navigateDetailsPage();
                } else {
                    this.domain.partNumberList = [];
                    this.domain.partList.set([]);
                    self.domain.tcSelectedRow = e.key;
                    this.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.tcSelectedRow);
                    this.domain.partNumberList.push( e.key.ulPartNumber );
                    this.domain.partList.update(arr => [...arr, {
                        "partNo":   e.key.ulPartNumber,
                        "ulsn":     e.key.ulsn,
                        "ulRev":    e.key.ulRev,
                        "partDesc": e.key.partDescription
                    }]);
                    e.component.selectRows([e.key], false);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            self.domain.allSelectedListRows = e.selectedRowsData;
            if (e.selectedRowsData.length > 0) {
                self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
                self.domain.tcSelectedRow = self.domain.currentGridResults[self.domain.currentRecordIndex];
            } else {
                self.domain.tcSelectedRow = {};
                self.domain.currentRecordIndex = -1;
            }
        };

        const gridHelper = this.tcListGridHelper();
        if (gridHelper) {
            gridConfig.stateStoring = gridHelper.initGridStateStoring(this.domain.getListGridSetting());
            gridConfig.toolbar = gridHelper.getToolBarConfig(gridConfig.columns);
        }
        return gridConfig;
    }

    changeRowAfterInitialization(){
     if (this.domain.allSelectedListRows.length == 0) {
                    if (this.domain.currentRecordIndex == -1) {
                        this.domain.currentRecordIndex = 0;
                    }
                    this.domain.tcSelectedRow = this.domain.currentGridResults[this.domain.currentRecordIndex];
                    this.domain.partNumberList = [];
                    this.domain.partList.set([]);
                    if (!objectIsEmpty(this.domain.tcSelectedRow)) {
                        this.domain.partNumberList.push(this.domain.tcSelectedRow.ulPartNumber);
                        this.domain.partList.update(arr => [...arr, {
                            "partNo":   this.domain.tcSelectedRow.ulPartNumber,
                            "ulsn":     this.domain.tcSelectedRow.ulsn,
                            "ulRev":    this.domain.tcSelectedRow.ulRev,
                            "partDesc": this.domain.tcSelectedRow.partDescription
                        }]);
                    }
                    this.changeSelectedRow();
                } else {
               this.dataGrid().getGridInstance().selectRows(this.domain.allSelectedListRows, false);
                }

            this.domain.allSelectedListRows = this.dataGrid().getGridInstance().getSelectedRowsData();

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
                    this.domain.tcSelectedRow = {};
                    this.domain.allSelectedListRows = [];
                    this.domain.currentRecordIndex = -1;
                    if (!isNullOrUndefinedOrOnlySpaces(data.message)) {
                        this.warningMessage = this.getVariMessage(data.message);
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage,this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.domain.tcList.set([]);
                        this.loadMapSource();
                    } else {
                        this.domain.tcList.set(data.tcList);
                        this.domain.tcSelectedRow = {};
                        this.domain.allSelectedListRows = [];
                        this.domain.currentRecordIndex = -1;
                        this.firstLoad = true;
                        this.loadMapSource();
                    }
                });
            }
        } else {
            this.domain.lastQuery = params;
            if (params) {
                params.rStatus = this.addCol.active.val ? 'A' : 'D';
                this.tcListService.queryTraceableList(params).subscribe(data => {
                    if (!isNullOrUndefinedOrOnlySpaces(data.message) && !this.isMessageTypeInfo(data.message, data.messageType)) {
                        this.warningMessage = this.getVariMessage(data.message);
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage,this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.tcList.set(data.tcList);
                        this.domain.tcSelectedRow = {};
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
        if (this.domain.isShopFloorTc() ) {
            this.navigate(['/app/shopfloorexecution/sfetraceableconfiguration/sfetcdetail']);
        } else {
            this.navigate(['/app/traceableconfiguration/tcdetail']);
        }
    }

    massCompletionClicked() {
        let message = this.getVariMessage("CREATE_LIST_OF_TRACEABLE_CONFIGURATIONS_ELIGIBLE_FOR_COMPLETION_APPROVAL");
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OKCANCEL).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                this.openTcCompletionApprovalModal();
            }
        });
    }

    openTcCompletionApprovalModal() {
        this.tcCompletionApprovalGridConfig.set(this.getTcCompletionApprovalGridConfig());

        if (!this.objectIsEmpty(this.domain.snUpperLevelFromModal)) {
            if (this.domain.tcCompletionApprovalGridData && this.domain.tcCompletionApprovalGridData().length > 0) {
                let index = this.domain.tcCompletionApprovalGridData().findIndex(row =>
                    row.ulsn == this.domain.snUpperLevelFromModal.ulsn );
                if (index > -1) {
                    this.domain.tcCompletionApprovalGridData.update(arr => {
                        const newArr = [...arr];
                        const updated = { ...newArr[index] };
                        if (updated.passFail == "FAIL") {
                            updated.passFail = null;
                        }
                        updated.deviceApproved = this.domain.snUpperLevelFromModal.deviceApproved;
                        updated.isConfigComplete = this.domain.snUpperLevelFromModal.isConfigComplete;
                        newArr[index] = updated;
                        return newArr;
                    });
                }
                this.domain.snUpperLevelFromModal = {};
            }
        } else {
            this.getTcCompletionApprovalGridData();
        }

        const modal = this.tcCompletionApprovalModal();
        if (modal) {
            ($(modal.nativeElement) as any).modal('show');
        }
    }

    getTcCompletionApprovalGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.tcCompletionApprovalGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.tcListService.getTcCompletionApprovalGridColumns(this.lang(), this);
        gridConfig.columnAutoWidth = true;
        gridConfig.scrolling.rowRenderingMode = 'virtual';
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
        };

        gridConfig.stateStoring = this.approvalGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.approvalGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getTcCompletionApprovalGridData() {
        let upperLevelTcRequestDtoList = [];
        for (let item of this.domain.allSelectedListRows) {
            let temp = {
                "ulsn": item.ulsn,
                "businessUnit": item.businessUnit
            }
            upperLevelTcRequestDtoList.push(temp);
        }
        let params = {
            "businessUnit":       this.userData.businessUnit,
            "upperLevelTcRequestDtoList": upperLevelTcRequestDtoList
        };

        this.tcListService.getTcCompletionApprovalRecords(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.tcCompletionApprovalGridData.set(data.snUpperLevelHistList ?  data.snUpperLevelHistList : []);
            }
        });
    }

    massCompleteEnabled() {
        return this.domain.tcCompletionApprovalGridData().filter(row => row.isConfigComplete == 'F').length > 0;
    }

    massApproveEnabled() {
        return this.domain.tcCompletionApprovalGridData().filter(row => row.deviceApproved == 'F').length > 0;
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
        if (this.domain.tcCompletionApprovalGridData && this.domain.tcCompletionApprovalGridData().length > 0) {
            let tcToApproveList = [];
            this.domain.tcCompletionApprovalGridData().forEach(record => {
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
                            let index = this.domain.tcCompletionApprovalGridData().findIndex(row => row.ulsn == record.ulsn);
                            if (index > -1) {
                                this.domain.tcCompletionApprovalGridData.update(arr => {
                                    const newArr = [...arr];
                                    if (record.passed) {
                                        newArr[index] = { ...newArr[index], passFail: "PASS", deviceApproved: "T" };
                                    } else {
                                        newArr[index] = { ...newArr[index], passFail: "FAIL" };
                                    }
                                    return newArr;
                                });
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
        if (this.domain.tcCompletionApprovalGridData && this.domain.tcCompletionApprovalGridData().length > 0) {
            let tcToCompleteList = [];
            let validationPromises = [];
            let listToComplete = this.domain.tcCompletionApprovalGridData().filter(row => row.isConfigComplete != 'T');

            this.getLowerLevelListForMassCompleteTc(listToComplete).then(() => {
                listToComplete.forEach(record => {
                    validationPromises.push(this.completeValidations(record, true, false).then( e => {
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
                                    let index = this.domain.tcCompletionApprovalGridData().findIndex(row => row.ulsn == record.ulsn);
                                    if (index > -1) {
                                        this.domain.tcCompletionApprovalGridData.update(arr => {
                                            const newArr = [...arr];
                                            if (record.passed) {
                                                newArr[index] = { ...newArr[index], passFail: "PASS", isConfigComplete: "T" };
                                            } else {
                                                newArr[index] = { ...newArr[index], passFail: "FAIL" };
                                            }
                                            return newArr;
                                        });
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

    clearPassFailColumn() {
        this.domain.tcCompletionApprovalGridData().forEach(record => {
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
        return (this.isScreenViewOnly() || this.isNullOrUndefined(this.domain.allSelectedListRows) || this.domain.allSelectedListRows.length == 0
            || !this.enableMassCompletionBasedOnPartNumAndTraceByInventory()
            || (objectIsEmpty(this.domain.tcSelectedRow) || this.domain.tcSelectedRow.rstatus == 'D'));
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

            this.assetNumberFindForm.loadComponent().then(element=>{
                element.showFindForm(false, gtData)
            })
        }, 0);
    }

    assetNumberFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows[0].toolNum) {
            this.shelfLifeUpdateModalData().toolNum = selectedRows[0].toolNum;
        }

    }

    clearGridSelection() {
        this.domain.tcSelectedRow = {};
        this.domain.currentRecordIndex = -1;
        this.domain.allSelectedListRows = [];
        let dataGrid = this.dataGrid().getGridInstance();
        let keys = dataGrid.getSelectedRowKeys();
        dataGrid.deselectRows(keys);
    }

    cleanup ( eventType, transitionInfo ) {
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                this.goingToStateWithoutSaving = transitionInfo.goingToState;
                this.goingToStateParam = transitionInfo.goingToStateParams;
                if (transitionInfo && this.domain.isShopFloorTc() &&
                !this.alreadyWarnedForClockOn &&
                (this.goingToStateWithoutSaving.includes("/app/shopfloorexecution/sfetraceableconfiguration"))) {
                    if (this.userData.businessUnitObj.gBusinessUnitExt.sfeClockOnAutoPrompt === "T" && !this.isDisabledFromSFE()) {
                        this.sfeDomain.tipSfeClockComponent.runClockOn( this.userData.loginId, this.domain.externalDomain, this.userData).then( result => {
                            if (result.lessSerialValidationFailed) {
                                return;
                            }
                            this.alreadyWarnedForClockOn = true;
                            if ( result.clockedOn ) {
                                this.getClockState();
                            }
                            setTimeout(() => {
                                this.navigate([this.goingToStateWithoutSaving], this.goingToStateParam);
                            }, 100);
                        });
                    }
                    break;
                } else {
                    super.cleanup();
                    return true;
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }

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

    navigateToDetailScreen(options){
        let params = {
                "serialNum":  options.data.ulSerialNumber,
                "partNumber": options.data.ulPartNumber,
                "ulsn":       options.data.ulsn
            };
            let navigateToState = '/app/traceableconfiguration/tcdetail';
            if (this.tipSharedService.stateInfoService.getCurrentState().includes('shopfloorexecution')) {
                navigateToState = '/app/shopfloorexecution/sfetraceableconfiguration/sfetcdetail';
            }
            this.domain.navigatingFromTcCompletionApprovalModal = true;
            hideModal('#tcCompletionApprovalModal');
            this.navigate([navigateToState], params);

       }

       // Done button functionality for Test/Inspection, Receiving Inspection, IP Inspection
       canClickDone() {
           return this.domain.stateToReturn &&
                  (this.domain.stateToReturn.includes("testinspect") ||
                   this.domain.stateToReturn.includes("ipinspectresult") ||
                   this.domain.stateToReturn.includes("traceableresult"));
       }

       onDoneClick() {
           if (this.domain.stateToReturn) {
               this.navigate([this.domain.stateToReturn]);
               this.domain.stateToReturn = null;
           }
       }

       checkRecordLockStatus(lockSn) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "SN"
        };
        return firstValueFrom(this.tcListService.recordLockStatus(params)).then( result => {
            if (result && result) {
                if ( !(result.isLocked && result.lockedBy != this.userData.loginId) && !(result.isLocked && result.lockedBy == this.userData.loginId)) {
                    this.refreshData();
                }
                return result;
            }

            return null;
        });
    }

    refreshData() {
        if(this.domain.lastQuery) {
            this.getTcList(this.domain.lastQuery);
        }
    }
}


