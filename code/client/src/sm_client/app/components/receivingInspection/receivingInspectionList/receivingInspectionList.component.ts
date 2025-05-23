// LINT_TAG F191D41ADA624E8162FD3631E45FA7480551D017E5E01F6C4D216BE11DD8D5BC
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';

import { TipGridConfig, TipGridConfigPreparationParams } from '../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { GridComponent, gridDoubleClick } from '../../tipBasicComponents/grid/grid.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { StateInfoService } from 'src/sm_client/app/common/stateInfoService/stateInfoService.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { QueryBuilderConfig, QueryBuilderField, QueryBuilderQueryType, QueryParamsType } from '../../tipBasicComponents/query-builder/query-builder.types';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { UIRouter } from '@uirouter/core';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { ReceivingInspectionCommonController } from '../receivingInspectionCommonController';
import { ReceivingInspectionService } from '../receivingInspection.service';
import { ReceivingInspectionDomain } from '../receivingInspection.domain';
import DataSource from 'devextreme/data/data_source';
import { ReceivingInspectionListService } from './receivingInspectionList.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipPivotGridConfig } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types';
import { TipPivotGridHelper } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';
import { RiMassReassignRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riMassReassignRequestDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ReassigneeFindFormComponent } from '../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipPivotGridComponent } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';
import { isNullOrEmptyString, isObjectNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { storeState } from 'src/sm_client/app/utils/tipUtils';
import CustomStore from 'devextreme/data/custom_store';
import { ReceivingInspectionRecordDTO } from 'src/sm_client/app/common/dataservice/dto/receivingInspectionRecordDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';

@Component({
    templateUrl: './receivingInspectionList.html',
    selector: 'receiving-inspection-list'
})
export class ReceivingInspectionList extends ReceivingInspectionCommonController implements OnInit, OnDestroy, AfterViewInit {

    //
    @ViewChild("receivingInspectionGrid") dataGrid: GridComponent;
    @ViewChild("riAssigneeGrid") riAssigneeGrid: GridComponent;
    receivingInspectionGridHelper: GridHelper;
    savedQuery: QueryBuilderQueryType;
    qfQuery: QueryBuilderQueryType;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    stateInfoService: StateInfoService;
    addCol: {[key: string]: QueryBuilderField;};
    queryArg: QueryBuilderConfig;
    uiRouter: UIRouter;
    passedQuery: any;
    receivingInspectionGridContainer: string;
    receivingInspectionGenericName: string;
    riAssigneeGridContainer: string;
    pivotGridContainer: string;
    pivotGridGenericName: string;
    autoLoad: boolean;
    receivingInspectionGridConfig: TipGridConfig<any>;
    mapSource: DataSource;
    assigneeChanged: boolean;
    shouldPreventStateChange: boolean;
    pivotGridConfig: TipPivotGridConfig = {};
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource: PivotGridDataSource;
    filter: any = null;
    sortOptions: any = null;
    assignee: string;
    riAssigneeListData: any[];
    riListGridCustomStore: CustomStore;
    isGridContentReadyExecuted: boolean = false;
  
    @ViewChild(ReassigneeFindFormComponent) reAssigneeFindForm: ReassigneeFindFormComponent;
    @ViewChild('massReassign') massReassign: ElementRef;
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;
    selectedAssigneeRows: any[];
    isFieldsReadOnly: boolean;
    riAssigneeGridConfig: any;
    fromModuleScreen: string;
    parentType: ReceivingInspectionList;
    thisContext: ReceivingInspectionList = this;
    doubleClicked: boolean;

    constructor(public domain: ReceivingInspectionDomain, public receivingInspectionListService: ReceivingInspectionListService, 
        public receivingInspectionService: ReceivingInspectionService, public notificationService: NotificationService, public tipSharedService: TipSharedService) {
		super('receivingInspectionList', receivingInspectionService, domain, notificationService, tipSharedService, true);

        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.uiRouter = tipSharedService.uiRouter;
        this.stateInfoService = tipSharedService.stateInfoService;
    }

    ngOnInit(): void {
        if (this.tipSharedService.uiRouter.globals.params.data) {
            this.passedQuery = this.tipSharedService.uiRouter.globals.params.data.params;
            $log.info("passedQuery: ", this.passedQuery);
        }

        this.receivingInspectionGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RECEIVING_INSPECTION_LIST_GRID_CONTAINER;
        this.receivingInspectionGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RECEIVING_INSPECTION_LIST_GENERIC_NAME;

        this.riAssigneeGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RECEIVING_INSPECTION_LIST_ASSIGN_CONTAINER;

        this.domain.gridStateInfo.listQueryInitiated  = false;
		this.domain.isPivotGridUpdated = false;
        this.pivotGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_INSPECT_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_INSPECT_LIST_PIVOT_GENERIC_NAME;
        this.isGridContentReadyExecuted = false;

        this.savedQuery = null;
        this.fromModuleScreen = "RI_ASSIGN";
        this.parentType = this;

        
        this.subscribeToEventQueueService(this.domain, 'RECEIVING_INSPECTION_RECORD_CHANGED', () => {
            this.changeSelectedRow();
            this.initializeRiIdentificationFields();
        });
        

        this.autoLoad = (this.domain.receivingInspectionListData.length > 0 || this.passedQuery ) ? false : true;
        this.addCol = {};
        this.addCol.showTrace = {
            "display": 'SHOW_TRACE',
            "val":     false
        };
        this.addCol.showTraceQueryTab = {
            "display": 'SHOW_TRACE',
            "val":     false
        };
        // this.queryArg = {
        //     "queryType":    'RI',
        //     "accessName":   '',
        //     "useDefault":   true,
        //     "loadFunction": this.handleQuery,
        //     "autoLoad":     this.autoLoad,
        //     "ctx":          this,
        //     "addCol":       this.addCol
        // };

        this.queryArg = {
            "queryType":    'RI',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     this.autoLoad,
            "addCol":       this.addCol
        };

        this.subscribeToEventQueueService(this.domain, 'ADD_SI_RECORD', (arg) => {
            $log.info('SI record added');
            this.addListItem(arg);
        });

        this.domain.firstRILoad = true;
        this.checkRiRecordLockStatus();

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {        
            this.refreshList();
        });
        if(this.domain.isRecordRefreshing) {
            this.refreshList();
        }
        
    }

    ngAfterViewInit(): void {
        this.receivingInspectionGridHelper = new GridHelper(this.angularDataService, this.receivingInspectionGridContainer, 
            this.receivingInspectionGenericName, this.dataGrid.getGridInstance());
        
        this.mapSource = new DataSource( {
            "store":    this.domain.receivingInspectionListData ? this.domain.receivingInspectionListData.slice() : [],
            "paginate": false,
        } );
        this.receivingInspectionGridConfig = this.getListGridConfig(this);

        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());
        //this.setPivotGridConfig();
        
        
        if (this.domain.shouldPerformOpenQueryOnGridLoad()){
            this.domain.resetGridStateAfterRecordCreationForOpenQuery(this.dataGrid);
            this.handleQuery({"params": lodash.cloneDeep(this.passedQuery), "querySource": null});
        }else if (this.passedQuery) {
            this.handleQuery({"params": lodash.cloneDeep(this.passedQuery), "querySource": null});
        }else if(this.domain.lastQuery){
            this.refreshList();
        }
    }

    ngOnDestroy(): void {
        if (this.domain.gridStateInfo.selectedHeaderRowIndex != null) {
			this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
		}
        super.onDestroy();
    }


    checkEscape(e) {
        $log.info("checkEscape: ", e);
        if (e.key === "Escape" || e.key === "Esc") {
            this.assignClickCancel();
            e.stopPropagation();
            e.preventDefault();
        }
    }

    cleanup(eventType, transitionInfo) {
        $log.info("Component CleanUp");
        switch (eventType) {
            case "tip:download":
                break;
            case "stateChange":
                {
                    super.cleanup(eventType, transitionInfo);
                    let goingTo = transitionInfo.goingToState;
                    $log.info( "goingtostate=", goingTo );
                    if (this.assigneeChanged && this.shouldPreventStateChange) {
                        this.messageDialogBoxService.show("WARNING_ABOUT_TO_DISCARD_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.shouldPreventStateChange = false;
                                this.uiRouter.stateService.go(goingTo);
                            }
                        });
                        return false;
                    }
                }
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            default:
                break;
        }
        return true;
    }

    addListItem (item) {
        this.mapSource = new DataSource({
            "store":    this.domain.receivingInspectionListData,
            "paginate": false
        });
        this.domain.currentSelectedRI = item.payload ?? {};
        this.dataGrid.getGridInstance().refresh();
        setTimeout(() => {
            this.domain.currentRIIndex = this.domain.currentReceivingInspectionGridResults.indexOf(this.domain.currentSelectedRI);
            this.changeSelectedRow();
            this.initializeRiIdentificationFields();
        }, 0);
    }

    refreshList() {
        if (this.savedQuery) {
            this.loadRIListGrid(this.savedQuery);
        } else if(this.domain.lastQuery) {
            this.loadRIListGrid(this.domain.lastQuery);
        }
    }

    handleQuery($event: QueryParamsType): void {
        this.domain.gridStateInfo.listQueryInitiated = true;
		this.domain.isPivotGridUpdated = false;		
		this.domain.initGridStateInfo();
        let params: QueryBuilderQueryType = $event.params;
        let qsource = $event.querySource;
        if (!params) {
            return;
        }
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        // 868 is the inspection status, 862 is inspection origin, the checkboxes cover both
        if (params.conditions && (params.conditions.includes(':868,') || params.conditions.includes(':862,'))) {
            this.domain.queryCheckBoxData.waitingInspection = false;
            this.domain.queryCheckBoxData.startedInspection = false;
            this.domain.queryCheckBoxData.completedInspection = false;
            this.domain.queryCheckBoxData.waitingSourceInspection = false;
            this.domain.queryCheckBoxData.startedSourceInspection = false;
            this.domain.queryCheckBoxData.completedSourceInspection = false;
        } else {
            params.waitingInspection = this.domain.queryCheckBoxData.waitingInspection;
            params.startedInspection = this.domain.queryCheckBoxData.startedInspection;
            params.completedInspection = this.domain.queryCheckBoxData.completedInspection;
            params.waitingSourceInspection = this.domain.queryCheckBoxData.waitingSourceInspection;
            params.startedSourceInspection = this.domain.queryCheckBoxData.startedSourceInspection;
            params.completedSourceInspection = this.domain.queryCheckBoxData.completedSourceInspection;
        }
        if (this.passedQuery) {
            if(params.conditions.includes(':385,'))
            {
                this.domain.queryCheckBoxData.waitingInspection = false;
                this.domain.queryCheckBoxData.startedInspection = false;
                this.domain.queryCheckBoxData.completedInspection = false;
                this.domain.queryCheckBoxData.waitingSourceInspection = false;
                this.domain.queryCheckBoxData.startedSourceInspection = false;
                this.domain.queryCheckBoxData.completedSourceInspection = false;
            }
            params.waitingInspection = false;
            params.startedInspection = false;
            params.completedInspection = false;
            params.waitingSourceInspection = false;
            params.startedSourceInspection = false;
            params.completedSourceInspection = false;
            this.passedQuery = null;
        }
        if ( this.domain.queryCheckBoxData.skippable ) {
            params.skippable = "T";
        } else if ( this.domain.queryCheckBoxData.skippable === false) {
            params.skippable = "F";
        }

        params.allowViewRecordsInpectedByOthers = (this.domain.riPwAdmin.allowViewEditInspections === 'T');

        if (!params.showTrace && this.addCol.showTraceQueryTab.val == true) {
            params.showTrace = true;
        }

        this.savedQuery = lodash.cloneDeep(params);
        this.loadRIListGrid(params);
    }

    loadRIListGrid(params) {
        let self = this;
        this.domain.lastQuery = params;
        $log.info(`queryRIList start: ${new Date().getTime() - this.domain.startMs}`);
        if (this.dataGrid && this.dataGrid.getGridInstance() && !listNullOrEmpty(this.dataGrid.getGridInstance().getCombinedFilter())) {
            let loadoption = {filter: this.dataGrid.getGridInstance().getCombinedFilter()};
            params.loadOptions = this.dataGrid.extractValidLoadOptionsAsPlainObject(loadoption);
        }
        if (params) {
            this.setupCustomStoreForQuery(params);
        }
    }

    setupCustomStoreForQuery(params: QueryBuilderQueryType) {
        this.riListGridCustomStore = this.dataGrid.setupCustomStoreForQuery("risn", params, (params) => this.performRiListQuery(params));
        console.log(this.riListGridCustomStore);
    }


    performRiListQuery (params: QueryBuilderQueryType, isPivotGridQuery: boolean = false) {
        let self = this;
        return firstValueFrom(this.receivingInspectionListService.queryRIList(params)).then( data => {
            $log.info(`queryRIList received: ${new Date().getTime() - this.domain.startMs}`);
            $log.info("queryRIList result: ", data);
            if ( data.message && data.messageType != "INFO") {
                self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (!isPivotGridQuery) {
                if (data.message) {
                    self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                }
                if (this.passedQuery) {
                    this.passedQuery = null;
                }

                const currentPageIndex = this.dataGrid.getGridInstance().pageIndex();
				this.domain.gridStateInfo.pageData.set(currentPageIndex, data.riRecords ? data.riRecords : []);
                this.dataGrid.updateSelectedRowIndex(currentPageIndex);

                
                //self.domain.clear();
                self.getPwAdmin();
                self.domain.receivingInspectionListData = data.riRecords;
                self.mapSource = new DataSource({
                    "store":    self.domain.receivingInspectionListData,
                    "paginate": false
                });
                self.domain.currentReceivingInspectionGridResults = (self.mapSource.store() as any)._array.slice();
                self.filter = null;
                self.sortOptions = null;
                //self.clearGridSelection();
                if ( self.domain.receivingInspectionListData && self.domain.receivingInspectionListData.length > 0 ) {
                    //self.buildAdditionalGridColumns();
                    self.domain.currentSelectedRI = self.domain.receivingInspectionListData[0] ?? {};
                    self.domain.currentRIIndex = 0;
                    if (self.domain.receivingInspectionListData.length == 1 && !this.domain.isRecordRefreshing) {
                        self.domain.modifiedRiIdentRec = {};
                        self.uiRouter.stateService.go('app.receivinginspection.receivinginspectionidentification');
                    } else {
                        self.changeSelectedRow();
                    }
                    this.domain.isRecordRefreshing = false;
                    self.initializeRiIdentificationFields();
                }

                return Promise.resolve({
                    "data": data.riRecords ?? [],
                    "totalCount": data.totalCount ?? 0
                });
                
            }
        }).catch(err => {
			this.messageDialogBoxService.show(err, this.enums.MESSAGE_DIALOG_BOX.OK);
			return Promise.resolve({
				"data":       [],
				"totalCount": 0
			});
		});
    }

    assignAll() {
        $log.info("assignAll");
        let dataGrid = this.riAssigneeGrid.getGridInstance();
        let selected = dataGrid.getSelectedRowsData();
        for (let i = 0; i < selected.length; i++) {
            let orig = selected[i].whoResp;
            selected[i].whoResp = this.assignee;
            if (orig != this.assignee) {
                this.assigneeChanged = true;
            }
        }
        dataGrid.refresh();
    }

    assignClickOk() {
        $log.info("assignClickOK");
        let dataGrid = this.riAssigneeGrid.getGridInstance();
        dataGrid.saveEditData().then( () => {
            let changed = [];
            this.riAssigneeListData.forEach( (rec) => {
                let orig = this.domain.receivingInspectionListData.find( (item) => {
                    return item.riRecordPk == rec.riRecordPk;
                });
                if (!lodash.isEqual(rec, orig)) {
                    changed.push(rec);
                }
            });
            if (changed.length) {
                let params: RiMassReassignRequestDTO = {};
                params.riRecordDtoList = changed;
                params.businessUnit = this.userData.businessUnit;
                params.loginid = this.userData.loginId;
                this.receivingInspectionListService.massReassignRi(params).subscribe( data => {
                    $log.info("massReassignRi Result: ", data);
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let recList = data.riRecordList;
                        if (recList && recList.length) {
                            recList.forEach( (rec) => {
                                let orig = this.domain.receivingInspectionListData.find( (item) => {
                                    return item.riRecordPk == rec.riRecordPk;
                                });
                                if (orig) {
                                    orig.whoModified = rec.whoModified;
                                    orig.whoResp = rec.whoResp;
                                }
                            });
                        }
                        // let dg = this.dataGrid.getGridInstance();
                        // dg.refresh();
                        this.dataGrid.getGridInstance().refresh();
                        hideModal(this.massReassign.nativeElement);
                        this.assigneeChanged = false;
                    }
                });
            } else {
                hideModal(this.massReassign.nativeElement);
                this.assigneeChanged = false;
            }
        });
    }

    assignClickCancel() {
        $log.info("assignClickCancel");
        showModal(this.massReassign.nativeElement);
        if (this.assigneeChanged) {
            this.messageDialogBoxService.show("WARNING_ABOUT_TO_DISCARD_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then( response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    hideModal(this.massReassign.nativeElement);
                    this.riAssigneeListData = [];
                    this.assignee = null;
                    this.assigneeChanged = false;
                } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                    showModal(this.massReassign.nativeElement);
                } else {
                    this.assignClickCancel();
                }
            });
            setTimeout(()=> {
                showModal(this.massReassign.nativeElement);
            }, 0);
        } else {
            hideModal(this.massReassign.nativeElement);
        }
    }

    openAssignTo() {
        this.reAssigneeFindForm.openReassignModal();
    }

    approvalGroupFindFormGridClickOK(row) {
        $log.info("approvalGroupFindFormGridClickOK: ", row);
        if (row.apprGrp) {
            this.assignee = row.apprGrp;
        } else if (row.loginid) {
            this.assignee = row.loginid;
        } else {
            this.assignee = row.loginId;
        }
    }

    
    checkRiRecordLockStatus() {
        if (this.domain.currentSelectedRI && this.domain.currentSelectedRI.risn > 0) {
            //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
            this.checkRecordLockStatus(this.domain.currentSelectedRI.risn).then( data => {
                if (!objectIsEmpty(data)) {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if ( data.isLocked && this.domain.lockedByOther) {
                        if (data.lockedBy != this.userData.loginId) {
                            this.warningMessage = this.generateRecordLockInfoMessage(data);
                            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    } else {
                        this.subscribeRecordLockUpdate(this.domain.currentSelectedRI);
                    }
                }
            });
        }
    }

    changeSelectedRow(shouldUpdateDatagrid: boolean = false) {
        let dataGrid = this.dataGrid.getGridInstance();
        const allSelectedRows = this.domain.getAllSelectedListRows();
        if (dataGrid && shouldUpdateDatagrid) {
            if (allSelectedRows && allSelectedRows.length > 1) {
                dataGrid.selectRows(allSelectedRows, false);
            } else {
                dataGrid.selectRows([this.domain.getSelectedListRow()], false);
            }
            this.scrollToSelectedListRow(dataGrid, this.domain.gridStateInfo.currentPageIndex);
        }
        this.initializeRiIdentificationFields();
    }

    prepareGetGridConfigParams(): TipGridConfigPreparationParams {
        return {
            "isListGrid": true,
            "dataSource": this.riListGridCustomStore,
            "gridContainer": this.receivingInspectionGridContainer,
            "gridHelper": this.receivingInspectionGridHelper,
            "performTaskAfterQueryFunc": () => this.buildAdditionalGridColumns(),
            "onHeaderSelectionChangedFunc": (data, navigateToRecord) => this.listGridSelect(data, navigateToRecord),
            "isMultiSelect": true
        } as TipGridConfigPreparationParams;
    }

    listGridSelect(rowData: ReceivingInspectionRecordDTO, navigateToPage: boolean): void {
        this.domain.currentRIIndex = this.domain.gridStateInfo.selectedHeaderRowIndex;
        this.domain.setSelectedListRow({ ...rowData });
        this.changeSelectedRow(false);
    }

    getListGridConfig(self) {
        let gridConfig = this.dataGrid.getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams());
        gridConfig.columns = self.receivingInspectionListService.getListGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        // gridConfig.scrolling = {
        //     "mode": 'virtual'
        // };
        // gridConfig.selection = {
        //     "mode": 'multiple'
        // };
        // gridConfig.paging = {
        //     "enabled":  false,
        //     "pageSize": 10
        // };
        gridConfig.height = 500;

        const superOnIninitialized = gridConfig.onInitialized;
		gridConfig.onInitialized = (e) => {
			superOnIninitialized(e);
		}

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
            $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);

            if (self.domain.receivingInspectionListData && self.domain.receivingInspectionListData.length > 0) {
                if (self.domain.firstRILoad) {
                    self.domain.firstRILoad = false;

                    self.domain.currentReceivingInspectionGridResults = self.mapSource.store()._array.slice();

                    if (self.tipSharedService.stateInfoService.getPreviousState().includes("app.dashboard") && self.domain.receivingInspectionListData.length == 1) {
                        self.domain.currentSelectedRI = self.domain.receivingInspectionListData[0] ?? {};
                        self.domain.modifiedRiIdentRec = {};
                        self.uiRouter.stateService.go('app.receivinginspection.receivinginspectionidentification');
                    }

                    let keys = e.component.getSelectedRowKeys();
                    if (keys.length == 0 && (self.domain.currentSelectedRI == null || Object.keys(self.domain.currentSelectedRI).length === 0)) {
                        self.domain.currentSelectedRI = self.domain.currentReceivingInspectionGridResults[0] ?? {};
                    }
                    self.domain.currentRIIndex = self.domain.currentReceivingInspectionGridResults.indexOf(self.domain.currentSelectedRI);
                    if (self.domain.currentRIIndex >= 0) {
                        self.changeSelectedRow();
                        self.initializeRiIdentificationFields();
                    }
                    self.domain.readOnlyRiRecord = this.isReadOnlyInspectionRecord();
                }

                // let newFilter = e.component.getCombinedFilter();
                // let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;

                // let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                // if (isFilterOrSortChanged) {
                //     self.filter = newFilter;
                //     self.sortOptions = newSortOptions;
                //     self.mapSource.filter(self.filter ? self.filter : null);
                //     self.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                //     self.domain.currentReceivingInspectionGridResults = self.mapSource.store()._array.slice();

                //     if (self.filter || self.sortOptions) {
                //         self.mapSource.load().done((items) => {
                //             $log.info('My filtered datasource', items);
                //             self.domain.currentReceivingInspectionGridResults = items;
                //             self.setRecordAfterSortOrFilterChanged();
                //         });
                //     } else {
                //         self.setRecordAfterSortOrFilterChanged();
                //     }
                // }
            }
            e.component.endUpdate();
            storeState(e.component, this.domain.setGridSetting.bind(this.domain));
            $log.info(`onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        };
        //gridConfig.stateStoring = this.receivingInspectionGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.receivingInspectionGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshList.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent, (() => this.openPivotGrid())));

        
        // gridConfig.onRowClick = (e) => {
        //     if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
        //         this.doubleClicked = false;
        //         this.domain.currentSelectedRI = e.data ?? {};
        //         this.domain.currentRIIndex = this.domain.currentReceivingInspectionGridResults.indexOf(this.domain.currentSelectedRI);
        //         this.changeSelectedRow();
        //         if (gridDoubleClick(e)) {
        //             this.doubleClicked = true;
        //             this.domain.modifiedRiIdentRec = {};
        //             this.domain.modifiedRiIdentRec.riRecord = {};
        //             this.uiRouter.stateService.go('app.receivinginspection.receivinginspectionidentification');
        //         } else {
        //             setTimeout(() => {
        //                 if (!this.doubleClicked) {
        //                     this.initializeRiIdentificationFields();
        //                 }
        //             }, 350);
        //         }
        //     }
        // };

        const superOnSelectionChanged = gridConfig.onSelectionChanged;
        gridConfig.onSelectionChanged = (e) => {
            if(this.isGridContentReadyExecuted) {
                superOnSelectionChanged(e);
                this.domain.allSelectedListRows = e.selectedRowsData;
            }
            // if (e.selectedRowsData.length > 0) {
            //     self.domain.allSelectedListRows = e.selectedRowsData;
            //     self.domain.currentSelectedRI = e.selectedRowsData[0] ?? {};
            //     self.domain.currentRIIndex = self.domain.currentReceivingInspectionGridResults.indexOf(e.selectedRowsData[0]);
            //     self.domain.readOnlyRiRecord = this.isReadOnlyInspectionRecord();
            // } else {
            //     self.clearGridSelection();
            // }

        };

        return gridConfig;
    }

    openPivotGrid() {		
		if(!this.domain.isPivotGridUpdated) {
			this.setPivotGridConfig();
			this.updatePivotDataSource();

			this.domain.isPivotGridUpdated = true;
		}
	}

    getAssigneeGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riAssigneeGridContainer);
        gridConfig.columns = self.receivingInspectionListService.getAssignGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.editing = {
            "allowUpdating":         true,
            "allowDeleting":         false,
            "allowAdding":           false,
            "mode":                  'cell',
            "selectTextOnEditStart": true,
            "startEditAction":       'click'
        };
        gridConfig.columnChooser = {
            "enabled": false
        };
        // gridConfig.stateStoring = false;
        gridConfig.height = 600;
        gridConfig.onContentReady = (e) => {
            $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
        };
        gridConfig.onSelectionChanged = (e) => {
            this.selectedAssigneeRows = e.selectedRowsData;
        };
        gridConfig.onRowUpdated = () => {
            self.assigneeChanged = true;
        };

        return gridConfig;
    }

    initializeRiIdentificationFields() {
        if (this.domain && this.domain.currentSelectedRI && this.domain.currentSelectedRI.risn) {
            let params = {
                "risn":         this.domain.currentSelectedRI.risn,
                "businessUnit": this.userData.businessUnit
            };
            this.receivingInspectionListService.getRIIdent(params).subscribe(data => {
                $log.info("getRIIdent results: ", data);
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (!objectIsEmpty(this.domain.currentSelectedRI)) {
                        this.formatDate(data.riRecord);
                        this.domain.riIdentRec = data;
                        this.domain.modifiedRiIdentRec = lodash.cloneDeep(this.domain.riIdentRec);
                    }
                }
            });
        }
        this.isFieldsReadOnly = this.domain.isScreenReadOnly || this.objectIsEmpty(this.domain.currentSelectedRI) || this.getInspStatus() == 'W' || this.domain.readOnlyRiRecord;
    }

    formatDate(riRecord) {
        riRecord.dateInsp = riRecord.dateInsp ? new Date(riRecord.dateInsp) : null;
        riRecord.dateCreated = riRecord.dateCreated ? new Date(riRecord.dateCreated) : null;
    }

    openReassignModal() {
        this.riAssigneeListData = [];
        this.shouldPreventStateChange = true;
        this.assigneeChanged = false;
        this.assignee = null;
        let dataGrid = this.dataGrid.getGridInstance();
        let data = dataGrid.getSelectedRowsData();
        for (let i = 0; i < data.length; i++) {
            this.riAssigneeListData.push(lodash.cloneDeep(data[i]));
        }
        if (this.riAssigneeListData.length) {
            this.riAssigneeGridConfig = this.getAssigneeGridConfig(this);
            showModal(this.massReassign.nativeElement);
        } else {
            this.messageDialogBoxService.show("SELECT_A_RECORD", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    canReProcessForAutomation() {
        return (this.userData.businessUnitObj && !this.domain.isScreenReadOnly && this.domain.riPwAdmin && this.domain.riPwAdmin.allowReprocessAutomation == 'T'
                    && (this.userData.businessUnitObj.autoProcessRiSkipClose == 'T' || this.userData.businessUnitObj.autoProcessRiCertClose == 'T'
                            || this.userData.businessUnitObj.autoProcessRiSrcClose == 'T') && !this.domain.readOnlyRiRecord);
    }

    canMassReassign() {
        return (this.domain.riPwAdmin && this.domain.riPwAdmin.allowMassUpdateRi == 'T' && !this.domain.isScreenReadOnly && !this.domain.readOnlyRiRecord);
    }

    reprocessForAutomation() {
        let dataGrid = this.dataGrid.getGridInstance();
        if (dataGrid) {
            let receiverList = [];
            let selectedRows = dataGrid.getSelectedRowKeys();
            if (selectedRows && selectedRows.length > 0) {
                for (let i = 0;i < selectedRows.length ; i++) {
                    receiverList.push(selectedRows[i].receiverNum);
                }
            }
            let params = {
                "inspectionList": receiverList,
                "businessUnit":   this.userData.businessUnit
            };
            this.receivingInspectionListService.reProcessForAutomation(params).subscribe(data => {
                $log.info("getRIIdent results: ", data);
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.automatedReceivers || data.notAutomatedReceiver) {
                    let message = "";
                    let automatedReceivers = data.automatedReceivers;
                    if (!this.objectIsEmpty(automatedReceivers)) {
                        message = message + this.vari[0].FOLLOWING_RECEIVER_AUTOMATED + "\n";
                        for (let receiverNum in automatedReceivers) {
                            if (automatedReceivers[receiverNum] == "SKIP_LOT") {
                                let tempMsg = receiverNum + ": " + this.vari[0].RECEIVER_AUTOMATED_USING_SKIP_LOT + "\n";
                                message += tempMsg;
                            } else if (automatedReceivers[receiverNum] == "CERTIFIED_SUP_PART") {
                                let tempMsg = receiverNum + ": " + this.vari[0].RECEIVER_AUTOMATED_USING_CERTIFIED_SUP_PART + "\n";
                                message += tempMsg;
                            } else {
                                let tempMsg = receiverNum + ": " + this.vari[0].RECEIVER_AUTOMATED_USING_MATCHING_SOURCE_INSPECTION.replace( "%2%", automatedReceivers[receiverNum] ) + "\n";
                                message += tempMsg;
                            }
                        }
                        message += "\n";
                    }

                    let notAutomatedReceiver = data.notAutomatedReceiver;
                    if (!this.objectIsEmpty(notAutomatedReceiver)) {
                        message = message + this.vari[0].FOLLOWING_RECEIVER_DID_NOT_AUTOMATE + "\n";
                        for (let receiverNum in notAutomatedReceiver) {
                            let tempMsg = receiverNum + ": " + this.getAutomationValidationError(notAutomatedReceiver[receiverNum]) + "\n";
                            message += tempMsg;
                        }
                    }

                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.OK && !this.objectIsEmpty(automatedReceivers)) {
                            //Change the status in the List or requery
                            this.loadRIListGrid(this.savedQuery);
                        }
                    });
                } else {
                    //Change the status in the List or requery
                    this.loadRIListGrid(this.savedQuery);
                }
            });
        }
    }

    getAutomationValidationError(message) {
        let errors;
        let isJson = true;
        let self = this;
        try {
            errors = JSON.parse(message);
        } catch (e) {
            isJson = false;
        }
        if (message.indexOf("exception") >= 0 || !isJson) {
            let messageToReturn = null;
            if (this.vari[0][message]) {
                messageToReturn = this.vari[0][message];
            } else {
                messageToReturn = message;
            }
            return messageToReturn;
        } else {
            this.validData = true;
            this.domain.savedDataConfirmMsgs = [];
            this.domain.modifiedRiIdentRec.userAcceptedWarnings = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";

            Object.keys(errors).forEach(key => {
                let valType = errors[key][0];
                if (valType == 'V' || valType == 'N') {
                    self.validData = false;
                    ekey = errors[key][1];
                    str = self.vari[0][ekey];
                    dkey = key;
                    if (str) {
                        if (self.vari[0][dkey]) {
                            errorMsg += (str.replace("%1%", self.vari[0][dkey]) + '\n');
                        } else {
                            errorMsg += (str.replace("%1%", dkey.split(', ').map(part => self.vari[0][part]).join(', ')) + '\n');
                        }
                    } else {
                        errorMsg += `${ekey}\n`.replace("%1%", self.vari[0][dkey]);
                    }
                } else {
                    ekey = errors[key][1];
                    let pair = [ key, ekey ];
                    self.domain.savedDataConfirmMsgs.push(pair);
                }
            });

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.domain.savedDataConfirmMsgs = [];
                return errorMsg;
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.domain.savedDataConfirmMsgs && this.domain.savedDataConfirmMsgs.length > 0) {
                    let key = this.domain.savedDataConfirmMsgs[0][0];
                    let ekey = this.domain.savedDataConfirmMsgs[0][1];
                    let dkey = key;
                    let messageToReplace = this.generateMessageUsingMultipleKeys(dkey);
                    let createWarningMessage;
                    if (this.vari[0][ekey]) {
                        createWarningMessage = this.vari[0][ekey];
                    } else {
                        createWarningMessage = ekey ? ekey : 'undefined';
                    }
                    createWarningMessage = createWarningMessage.replace("%1%", messageToReplace);
                    return createWarningMessage;
                }
            }
        }
    }

    clearGridSelection() {
        this.domain.currentRIIndex = -1;
        this.domain.currentSelectedRI = {};
        this.domain.allSelectedListRows = [];
        this.domain.modifiedRiIdentRec = {};
        this.domain.modifiedRiIdentRec.riRecord = {};
        let dataGrid = this.dataGrid.getGridInstance();
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(keys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRIIndex = this.domain.currentReceivingInspectionGridResults.indexOf(this.domain.currentSelectedRI);
        if (this.domain.currentRIIndex == -1) {
            if (this.domain.currentReceivingInspectionGridResults.length > 0) {
                this.domain.currentRIIndex = 0;
                this.domain.currentSelectedRI = this.domain.currentReceivingInspectionGridResults[0] ?? {};
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
        this.initializeRiIdentificationFields();
    }

    setPivotGridConfig() {
        let columns = this.buildAdditionalGridColumns();
        this.pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        this.pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
        //this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(this.domain.receivingInspectionListData, columns);
    }

    updatePivotDataSource() {
        const params: QueryBuilderQueryType = {...this.domain.lastQuery, isAllDataRequired: true, requireTotalCount: false};

		this.performRiListQuery(params, true).then((data) => {
			this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(data.data, this.buildAdditionalGridColumns());
		})
    }

    buildAdditionalGridColumns() {
        let dataGrid = this.dataGrid.getGridInstance();
        let columns = this.receivingInspectionListService.getListGridColumns(this.vari[0]);

        this.updateCustomColumnNames();

        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.domain.receivingInspectionListData, columns, [ 'RI_TRANSACT_SN' ]);
        additionalColumns = additionalColumns && additionalColumns.length > 0 ? additionalColumns : columns;
        return additionalColumns;
    }

    updateCustomColumnNames(): void {
        this.domain.receivingInspectionListData[0]?.additionalFields?.forEach(field => {
            if(field.name == 'CUSTOM1' && this.domain.riSetup && !isNullOrEmptyString(this.domain.riSetup.custom1Label)) {
                field.displayName = this.domain.riSetup.custom1Label;
            } else if(field.name == 'CUSTOM2' && this.domain.riSetup && !isNullOrEmptyString(this.domain.riSetup.custom2Label)) {
                field.displayName = this.domain.riSetup.custom2Label;
            } else if(field.name == 'CUSTOM3' && this.domain.riSetup && !isNullOrEmptyString(this.domain.riSetup.custom3Label)) {
                field.displayName = this.domain.riSetup.custom3Label;
            }
        })
    }

    isSourceInspActive() {
        return this.domain.riSetup && this.domain.riSetup.activateSrcInsp == 'T';
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    clearQuery(): void {
        this.savedQuery = null;
    }
}
