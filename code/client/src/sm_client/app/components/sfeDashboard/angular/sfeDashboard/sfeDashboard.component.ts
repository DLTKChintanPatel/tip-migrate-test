import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { SfeDashboardDomain } from "./sfeDashboard.domain";
import { SfeDashboardService } from "./sfeDashboard.service";
import BaseComponentController from "../../../baseComponent.controller";
import lodash from "lodash";
import Globalize from "jquery/globalize";
import { MessageDialogBoxAngularService } from "../../../messageDialogBoxAngular/messageDialogBoxAngular.service";
import { TipGridConfig } from "../../../tipBasicComponents/grid/grid.types";
import { GridComponent } from "../../../tipBasicComponents/grid/grid.component";
import { GridHelper } from "../../../tipBasicComponents/grid/gridHelper.util";
import { MESSAGE_DIALOG_BOX } from "../../../common/enums-angular";
import { SFEDashboardOperatorDataDTO } from "src/sm_client/app/common/dataservice/dto/sFEDashboardOperatorDataDTO.model";
import { SFEDashboardOperatorRequestDTO } from "src/sm_client/app/common/dataservice/dto/sFEDashboardOperatorRequestDTO.model";
import { SFEDashboardWorkAssignmentsDataDTO } from "src/sm_client/app/common/dataservice/dto/sFEDashboardWorkAssignmentsDataDTO.model";
import { hideModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { SFEDashboardRecentActivityDataDTO } from "src/sm_client/app/common/dataservice/dto/sFEDashboardRecentActivityDataDTO.model";
import { SFEDashboardNcActivityDataDTO } from "src/sm_client/app/common/dataservice/dto/sFEDashboardNcActivityDataDTO.model";
import { SFEDashboardSkillsDataDTO } from "src/sm_client/app/common/dataservice/dto/sFEDashboardSkillsDataDTO.model";
import { map } from "rxjs/operators";
import { of } from "rxjs";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { SkillPersonnelFindFormComponent } from "../../../common/findFormAngular/skillPersonnelFindForm/skillPersonnelFindForm.component";
import { TipInfoDrilldownComponent } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.component";

@Component({
    selector: 'sfe-dashboard',
    templateUrl: './sfeDashboard.html',
})

export class SfeDashboard extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit{
    sfeDashboardService: SfeDashboardService;
    dataService: DataService;
    domain: SfeDashboardDomain;
    messageDialogBoxAngularService: MessageDialogBoxAngularService;
    uiRouter: UIRouter;
    vari: any[];

    isModified: boolean;
    isWorkAssignmentDataEdited: boolean;
    recentActivityGridContainer: string;
    recentActivityGridGenericName: string;
    recentActivityGridCanEdit: boolean;
    recentActivityGridCanDelete: boolean;
    sfeDashboardGridContainer: string;
    sfeDashboardGridGenericName: string;
    sfeDashboardGridCanEdit: boolean;
    sfeDashboardGridCanDelete:boolean;
    ncActivityGridContainer: string;
    ncActivityGridGenericName: string;
    ncActivityGridCanEdit: boolean;
    ncActivityGridCanDelete: boolean;
    operatorSkillsGridContainer: string;
    operatorSkillsGridGenericName: string;
    operatorSkillsGridCanEdit: boolean;
    operatorSkillsGridCanDelete: boolean;
    workAssignmentsGridContainer: string;
    workAssignmentsGridGenericName: string;
    workAssignmentsGridCanEdit: boolean;
    workAssignmentsGridCanDelete: boolean;
    currentSelectedActionCountGridRow: any;
    reqLoginId: any;
    viewSupervised: boolean;
    approvalGroupAssginedGridData: any[];
    totalDashboardAssingedRecord: any[];
    currentSelectedOperatorFromOperatorGrid: any;
    selectedInterval: string;

    workAssignmentsGridConfig: TipGridConfig<SFEDashboardWorkAssignmentsDataDTO>;
    operatorStatusGridConfig: TipGridConfig<SFEDashboardOperatorDataDTO>;
    recentActivityGridConfig: TipGridConfig<SFEDashboardRecentActivityDataDTO>;
    ncActivityGridConfig: TipGridConfig<SFEDashboardNcActivityDataDTO>;
    operatorSkillsGridConfig: TipGridConfig<SFEDashboardSkillsDataDTO>;

    operatorData: any;
    @ViewChild('sfeDashboardDataGrid') sfeDashboardDataGrid: GridComponent;
    @ViewChild('recentActivityDataGrid') recentActivityDataGrid: GridComponent;
    @ViewChild('ncActivityDataGrid') ncActivityDataGrid: GridComponent;
    @ViewChild('operatorSkillsDataGrid') operatorSkillsDataGrid: GridComponent;
    @ViewChild('workAssignmentsDataGrid') workAssignmentsDataGrid: GridComponent;
    

    sfeDashboardGridHelper: GridHelper;
    recentActivityGridHelper: GridHelper;
    ncActivityGridHelper: GridHelper;
    operatorSkillsGridHelper: GridHelper;
    workAssignmentsGridHelper: GridHelper;

    workAssignmentsGridData: SFEDashboardWorkAssignmentsDataDTO[];
    currentSelectedWorkAssignmentRecord: any;
    operatorClicked: boolean;
    operatorGridData: SFEDashboardOperatorDataDTO[];
    recentActivityGridData: SFEDashboardRecentActivityDataDTO[];
    operatorNCGridData: SFEDashboardNcActivityDataDTO[];
    operatorSkillsGridData: SFEDashboardSkillsDataDTO[];
    IsVisible: boolean;

    skillPersonnelFindForm = new LazyLoadedChildHelper<SkillPersonnelFindFormComponent>();
    @ViewChild(SkillPersonnelFindFormComponent) set skillPersonnelFindFormInit(e: SkillPersonnelFindFormComponent) {
        this.skillPersonnelFindForm.componentSetter(e);
    }

    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

    constructor(sfeDashboardService: SfeDashboardService, dataService: DataService, sfeDashboardDomain: SfeDashboardDomain,
                messageDialogBoxAngularService: MessageDialogBoxAngularService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("sfeDashboard", dataService, uiRouter, sfeDashboardDomain, tipSharedService);
        
        this.sfeDashboardService = sfeDashboardService;
        this.dataService = dataService;
        this.domain = sfeDashboardDomain;
        this.messageDialogBoxAngularService = messageDialogBoxAngularService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        $("#dashboard").addClass("active");
        this.userData = this.dataService.getUser().getUserData();
        this.domain.allowDashboardConfig = (this.userData.consolidatedSecurityGroup.allowDashboardConfig == "T");
        $log.info("LoggedIn UserId", this.userData.loginId);
        this.setLanguage();
        this.isModified = false;
        this.isWorkAssignmentDataEdited = false;
        this.activate();

        let self = this;
        if (!this.vari) {
            this.initLanguage();
        }

        this.recentActivityGridContainer = 'sfeRecentActivityGridContainer';
        this.recentActivityGridGenericName = 'sfeRecentActivityGrid';
        this.recentActivityGridCanEdit = false;
        this.recentActivityGridCanDelete = true;

        this.sfeDashboardGridContainer = 'sfeDashboardGridContainer';
        this.sfeDashboardGridGenericName = 'sfeDashboardGrid';
        this.sfeDashboardGridCanEdit = false;
        this.sfeDashboardGridCanDelete = true;

        this.ncActivityGridContainer = 'sfeNcActivityGridContainer';
        this.ncActivityGridGenericName = 'sfeNcActivityGridGenericName';
        this.ncActivityGridCanEdit = true;
        this.ncActivityGridCanDelete = false;

        this.operatorSkillsGridContainer = 'sfeOperatorSkillsGridContainer';
        this.operatorSkillsGridGenericName = 'sfeOperatorSkillsGridGenericName';
        this.operatorSkillsGridCanEdit = true;
        this.operatorSkillsGridCanDelete = false;

        this.workAssignmentsGridContainer = 'workAssignmentsGridContainer';
        this.workAssignmentsGridGenericName = 'workAssignmentsGridGenericName';
        this.workAssignmentsGridCanEdit = true;
        this.workAssignmentsGridCanDelete = false;

        this.currentSelectedActionCountGridRow = null;
        this.reqLoginId = this.userData.loginId;
        this.viewSupervised = false;
        this.approvalGroupAssginedGridData = [];
        this.totalDashboardAssingedRecord = [];
        //$scope.IsVisible = false; //TODO
        this.IsVisible = false;
        this.currentSelectedOperatorFromOperatorGrid = null;
        this.selectedInterval = "7D";

        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', ()=> {
            self.vari = self.dataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, 'tip:logout', (event) => {
            $log.info("dashboard tip:logout", event);
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( lodash.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        Globalize.addCultureInfo("en", {
            "messages": {
                "dxList-selectAll":              "Select all",
                "dxDataGrid-headerFilterOK":     "Ok",
                "dxDataGrid-headerFilterCancel": "Cancel",
                "dxDataGrid-noDataText":         "No data"
            }
        });
        this.loadWorkAssignments();
        this.loadOperatorStatusGrid();
    }

    ngAfterViewInit(): void {
        this.sfeDashboardGridHelper = new GridHelper(this.dataService, this.sfeDashboardGridContainer, this.sfeDashboardGridGenericName, this.sfeDashboardDataGrid.getGridInstance());
        this.recentActivityGridHelper = new GridHelper(this.dataService, this.recentActivityGridContainer, this.recentActivityGridGenericName, this.recentActivityDataGrid.getGridInstance());
        this.ncActivityGridHelper = new GridHelper(this.dataService, this.ncActivityGridContainer, this.ncActivityGridGenericName, this.ncActivityDataGrid.getGridInstance()); 
        this.operatorSkillsGridHelper = new GridHelper(this.dataService, this.operatorSkillsGridContainer, this.operatorSkillsGridGenericName, this.operatorSkillsDataGrid.getGridInstance()); 
        this.workAssignmentsGridHelper = new GridHelper(this.dataService, this.workAssignmentsGridContainer, this.workAssignmentsGridGenericName, this.workAssignmentsDataGrid.getGridInstance()); 
        
        let self = this;

        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', ()=> {
            self.vari = self.dataService.returnLanguage();
            self.workAssignmentsGridConfig = self.getWorkAssignmentsGridConfig();
            self.operatorStatusGridConfig = self.getOperatorStatusGridConfig();
            self.recentActivityGridConfig = self.getRecentActivityGridConfig();
            self.ncActivityGridConfig = self.getNcActivityGridConfig();
            self.operatorSkillsGridConfig = self.getOperatorSkillsGridConfig();
        });

        if (self.vari) {
            self.workAssignmentsGridConfig = self.getWorkAssignmentsGridConfig();
            self.operatorStatusGridConfig = self.getOperatorStatusGridConfig();
            self.recentActivityGridConfig = self.getRecentActivityGridConfig();
            self.ncActivityGridConfig = self.getNcActivityGridConfig();
            self.operatorSkillsGridConfig = self.getOperatorSkillsGridConfig();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    Activate() {
        this.operatorData = this.domain.operatorData;
    }

    getOperatorStatusGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.sfeDashboardGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.sfeDashboardService.getOperatorStatusGridColumns(this.vari[0]);
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.rowDragging = {
            "allowReordering": false
            // "onReorder":       function(e) {
            //     self.reorderTrendGrid(e.toIndex, e.fromIndex, self);
            // }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
        };

        gridConfig.height = 300;

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            this.currentSelectedOperatorFromOperatorGrid = lodash.get(e, 'data.operator');
            this.loadGridsDataForSelectedTimeFrame();
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.operator != null)) {
                e.component.columnOption("operator", "allowEditing", true);
            } else {
                e.component.columnOption("operator", "allowEditing", false);
            }
        };
        gridConfig.stateStoring = this.sfeDashboardGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.sfeDashboardGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getRecentActivityGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.recentActivityGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.sfeDashboardService.getOperatorRecentActivityGridColumns(this.vari[0]);
        gridConfig.rowDragging = {
            "allowReordering": false,
            // "onReorder":       function(e) {
            //     self.reorderRecentActivityGrid(e.toIndex, e.fromIndex, self);
            // }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
        };
        gridConfig.height = 500;
        gridConfig.stateStoring = this.recentActivityGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.recentActivityGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getNcActivityGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ncActivityGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.sfeDashboardService.getOperatorNcActivityGridColumns(this.vari[0]);
        gridConfig.rowDragging = {
            "allowReordering": false,
            // "onReorder":       function(e) {
            //     self.reorderRecentActivityGrid(e.toIndex, e.fromIndex, self);
            // }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
        };
        gridConfig.height = 500;
        gridConfig.stateStoring = this.ncActivityGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.ncActivityGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getOperatorSkillsGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.operatorSkillsGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.sfeDashboardService.getOperatorSkillsGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = { "mode": 'single' };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.rowDragging = {
            "allowReordering": false,
            // "onReorder":       function(e) {
            //     self.reorderRecentActivityGrid(e.toIndex, e.fromIndex, self);
            // }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
        };
        gridConfig.height = 300;
        gridConfig.stateStoring = this.operatorSkillsGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.operatorSkillsGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getWorkAssignmentsGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.workAssignmentsGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.sfeDashboardService.getWorkAssignmentsGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = { "mode": 'single' };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };

        gridConfig.rowDragging = {
            "allowReordering": false,
            // "onReorder":       function(e) {
            //     self.reorderRecentActivityGrid(e.toIndex, e.fromIndex, self);
            // }
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            if (this.workAssignmentsGridData && this.workAssignmentsGridData.length > 0) {
                let selectedRowKeys = e.component.getSelectedRowKeys();
                let lastSelectedRow = this.currentSelectedWorkAssignmentRecord;
                if (selectedRowKeys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    this.currentSelectedWorkAssignmentRecord = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows(this.currentSelectedWorkAssignmentRecord, false);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowKeys.length > 0) {
                if (!this.isWorkAssignmentDataEdited) {
                    this.currentSelectedWorkAssignmentRecord = e.selectedRowKeys[0];
                } else if (this.currentSelectedWorkAssignmentRecord != e.selectedRowKeys[0]) {
                    e.component.selectRows([ this.currentSelectedWorkAssignmentRecord ], false);
                }
            }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (!this.isWorkAssignmentDataEdited && e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedWorkAssignmentRecord = e.data;
                this.changeSelectedRow();
            }
        };

        gridConfig.onEditingStart = (e) => {
            if (this.currentSelectedWorkAssignmentRecord != e.data && this.isWorkAssignmentDataEdited) {
                e.cancel = true;
            } else {
                this.currentSelectedWorkAssignmentRecord = e.data;
                this.changeSelectedRow();
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.dataField == 'operator' && e.row && e.row.rowType == 'data') {
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data.operator = args.value;
                    this.dataChanged();
                };
            }
        };
        gridConfig.height = 300;
        gridConfig.stateStoring = this.workAssignmentsGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.workAssignmentsGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    intervalForRetrivingGridsData(interval) {
        this.selectedInterval = interval;
        this.loadGridsDataForSelectedTimeFrame();
    }

    loadOperatorStatusGrid() {
        var self = this;
        let params: SFEDashboardOperatorRequestDTO = {
            "loginid":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
            "interval":     "3M"
        };
        self.operatorClicked = true;
        this.sfeDashboardService.getOperatorStatus(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else if (data.sfeOperatorDataList) {
                self.operatorGridData = data.sfeOperatorDataList;
            }
        });
    }

    loadWorkAssignments() {
        let self = this;
        this.isWorkAssignmentDataEdited = false;
        let params: SFEDashboardOperatorRequestDTO = {
            "loginid":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
            "interval":     "3M"
        };
        this.sfeDashboardService.getWorkAssignments(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else if (data.sfeWorkAssignmentsDataList) {
                this.isWorkAssignmentDataEdited = false;
                //  this.operatorData.operatorPk = data.sfeWorkAssignmentsDataList.setWorkOrderOperationStepsPk;
                self.workAssignmentsGridData = data.sfeWorkAssignmentsDataList;
            }
        });
    }

    skillPersonnelFindFormGridClickOK(skillPersonnelData: any[]) {
        hideModal("#skillPersonnelQuery");
        let rowIndex = this.currentSelectedWorkAssignmentRecord ? this.workAssignmentsGridData.indexOf(this.currentSelectedWorkAssignmentRecord) : -1;
        if (skillPersonnelData && skillPersonnelData.length > 0 && rowIndex > -1) {
            this.workAssignmentsGridData[rowIndex].operator = skillPersonnelData[0].loginId;
            this.dataChanged();
            this.changeSelectedRow();
        }
    }

    changeSelectedRow() {
        let dataGrid = this.workAssignmentsDataGrid.getGridInstance();
        dataGrid.selectRows(this.currentSelectedWorkAssignmentRecord, false);
    }

    dataChanged () {
        this.isWorkAssignmentDataEdited = true;
    }

    cancelChange() {
        this.loadWorkAssignments();
    }

    loadGridsDataForSelectedTimeFrame() {
        this.IsVisible = true;
        let params = {
            "loginid":      this.currentSelectedOperatorFromOperatorGrid,
            "businessUnit": this.userData.businessUnit,
            "interval":     this.selectedInterval
        };
        //Load operator related grids one by one
        let promise1 = this.getOperatorRecentActivity(params); //TODO does not return anything.
        let promise2 = this.getOperatorNcActivity(params);
        let promise3 = this.getOperatorSkills(params);

        Promise.all([ promise1, promise2, promise3 ]).then(data => { //TODO what is the use?
            $log.info('Operator Dashboard Grid: ', data);
        });
    }

    loadOperatorGrid(rowIndex, operator) {
        this.IsVisible = true;
        let datagrid = this.sfeDashboardDataGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(rowIndex);
        if (key) {
            datagrid.byKey(key).then(data => {
                setTimeout(() => { // Timeout will push the execution until find form is loaded in DOM
                    let params = {
                        "loginid":      data[operator],
                        "businessUnit": this.userData.businessUnit
                    };
                    //Load operator related grids one by one
                    let promise1 = this.getOperatorRecentActivity(params);
                    let promise2 = this.getOperatorNcActivity(params);
                    let promise3 = this.getOperatorSkills(params);

                    Promise.all([ promise1, promise2, promise3 ]).then(data => {
                        $log.info('Operator Dashboard Grid: ', data);
                    });
                }, 0);
            });
        }
    }

    getOperatorRecentActivity(params) {
        var self = this;
        this.IsVisible = true;
        this.sfeDashboardService.getOperatorRecentActivity(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else if (data.sfeRecentActivityDataList) {
                self.recentActivityGridData = data.sfeRecentActivityDataList;
            }
        });
    }

    getOperatorNcActivity(params) {
        var self = this;
        this.IsVisible = true;
        this.sfeDashboardService.getOperatorNcActivity(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else if (data.sfeNcActivityDataList) {
                self.operatorNCGridData = data.sfeNcActivityDataList;
            }
        });
    }

    getOperatorSkills(params) {
        var self = this;
        this.IsVisible = true;
        this.sfeDashboardService.getOperatorSkills(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else if (data.sfeSkillsDataList) {
                self.operatorSkillsGridData = data.sfeSkillsDataList;
            }
        });
    }

    drilldownOperator() { //TODO
        this.infoDrillDown.loadComponent().then(element => {
            element.viewInfoDrilldown(this.domain.getOperatorRecord().operator, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        })
    }

    openSkillPersonnelFindFormModal(workAssignmentPk) {
        let currentRecordPk = lodash.get(this, 'currentSelectedWorkAssignmentRecord.workOrderOperationStepsPk');
        if (this.isWorkAssignmentDataEdited && currentRecordPk != workAssignmentPk) {
            return;
        }
        this.currentSelectedWorkAssignmentRecord = this.workAssignmentsGridData.find(item => item.workOrderOperationStepsPk == workAssignmentPk);

        let params = {
            "skillLevelList":     this.getSkillLevelListFromCommaSeparatedString(this.currentSelectedWorkAssignmentRecord.skillsRequired),
            "businessUnit":       this.userData.businessUnit,
            "operationType":      this.currentSelectedWorkAssignmentRecord.operationType,
            "isFromSfeDashboard": true
        };

        this.skillPersonnelFindForm.loadComponent().then(component => {
            component.showFindForm(false, params);
        })
    }

    clearOperatorInWorkAssignmentGrid(workAssignmentPk) {
        let currentRecordPk = lodash.get(this, 'currentSelectedWorkAssignmentRecord.workOrderOperationStepsPk');
        if (this.isWorkAssignmentDataEdited && currentRecordPk != workAssignmentPk) {
            return;
        }
        this.currentSelectedWorkAssignmentRecord = this.workAssignmentsGridData.find(item => item.workOrderOperationStepsPk == workAssignmentPk);
        this.currentSelectedWorkAssignmentRecord.operator = null;
        this.isWorkAssignmentDataEdited = true;
        this.changeSelectedRow();
    }

    saveSfeOperator() {
        return this.saveSfeOperatorData(); //TODO this should return;
    }

    // saveSfeOperatorData() { //TODO remove
    //     let deferred = this.$q.defer();
    //     let errorMsg = "";
    //     let failedRowData = null;
    //     let self = this;

    //     let request = {
    //         "workOrderOperationStepsPk": this.currentSelectedWorkAssignmentRecord.workOrderOperationStepsPk,
    //         "loginId":                   this.userData.loginId,
    //         "businessUnit":              this.userData.businessUnit,
    //         "operator":                  this.currentSelectedWorkAssignmentRecord.operator,
    //         "operationCode":             this.currentSelectedWorkAssignmentRecord.operationCode,
    //         "workOrder":                 this.currentSelectedWorkAssignmentRecord.workOrder,
    //         "skillLevel":                this.currentSelectedWorkAssignmentRecord.skillsRequired,
    //         "partNumber":                this.currentSelectedWorkAssignmentRecord.partNumber,
    //         "stepOrder":                 this.currentSelectedWorkAssignmentRecord.stepOrder ? this.currentSelectedWorkAssignmentRecord.stepOrder : 0,
    //         "stepOrderSub":              this.currentSelectedWorkAssignmentRecord.stepOrderSub ? this.currentSelectedWorkAssignmentRecord.stepOrderSub : 0,
    //         "whoModifiedStep":           this.userData.loginId
    //         // "operatorData":  this.selectedRow
    //     };
    //     this.sfedashboardService.saveSfeOperator(request).then(data => {
    //         if (data.message) {
    //             this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
    //             deferred.resolve(false);
    //         } else {
    //             this.loadWorkAssignments();
    //         }
    //     });
    //     return deferred.promise;
    // }

    saveSfeOperatorData() {
        let isWarningShown: boolean = false;
        let request = {
            "workOrderOperationStepsPk": this.currentSelectedWorkAssignmentRecord.workOrderOperationStepsPk,
            "loginId":                   this.userData.loginId,
            "businessUnit":              this.userData.businessUnit,
            "operator":                  this.currentSelectedWorkAssignmentRecord.operator,
            "operationCode":             this.currentSelectedWorkAssignmentRecord.operationCode,
            "workOrder":                 this.currentSelectedWorkAssignmentRecord.workOrder,
            "skillLevel":                this.currentSelectedWorkAssignmentRecord.skillsRequired,
            "partNumber":                this.currentSelectedWorkAssignmentRecord.partNumber,
            "stepOrder":                 this.currentSelectedWorkAssignmentRecord.stepOrder ? this.currentSelectedWorkAssignmentRecord.stepOrder : 0,
            "stepOrderSub":              this.currentSelectedWorkAssignmentRecord.stepOrderSub ? this.currentSelectedWorkAssignmentRecord.stepOrderSub : 0,
            "whoModifiedStep":           this.userData.loginId
            // "operatorData":  this.selectedRow
        };
        this.sfeDashboardService.saveSfeOperator(request).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxAngularService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                isWarningShown = true;
            } else {
                this.loadWorkAssignments();
            }
        });
        return isWarningShown ? of(false) : of(); //TODO subscription will not finish.
    }

    saveAndNavBack() {
        let dataGrid = this.workAssignmentsDataGrid.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        dataGrid.saveEditData().then(() => {
            //this.saveSfeOperator(selectedRows).then((data) => { //TODO
            this.saveSfeOperator().subscribe((data) => {
                if (data) {
                    this.navBackToSfeDashboard();
                }
            });
        });
    }

    cancelAndNavBack() {
        this.isModified = false;
        this.navBackToSfeDashboard();
    }

    navBackToSfeDashboard() {//TODO
        this.uiRouter.stateService.go('app.sfedashboard')
    }

    setLanguage() {
        this.vari = this.dataService.returnLanguage();
    }

    getSkillLevelListFromCommaSeparatedString(skillLevelString) {
        let skillLevelList = [];
        if (!this.isNullOrEmpty(skillLevelString)) {
            skillLevelList = skillLevelString.split(",").map(item => {
                return item.trim();
            });
        }
        return skillLevelList;
    }

    getWorkOrderTemplateParams(workOrder) {
        let params: any = {
            "QEValue": workOrder,
            "QEChoice": "WO"
        };
        params.menuAccessMap = 'SFEfrmSfeProcess822';
        return params;
    }

    getNcNumberTemplateParams(ncNumber) {
        let params: any = {
            "queryType":           "NC",
            "isEnabledDoneButton": true,
            "stateToReturn":       'app.dashboard'
        };
        let cond = {
            "relation": "AND",
            "conditions": [
                {
                    "columnValue":    115,
                    "operationValue": "3",
                    "criteriaValue":  [ncNumber]
                }
            ]
        };
        params.conditions = JSON.stringify(cond);
        params.menuAccessMap = 'NCfrmNcProcess65';              
        return params;
    }

    navigateToScreen(businessUnit, navigateToState, params) {
        let self = this;
        let menuAccessMap = lodash.get(self.userData, 'menuAccessMap');
        let menuItem = lodash.get(params, 'menuAccessMap');
        let haveAccessPermission = this.checkNavigatePermissionToState(menuAccessMap, menuItem);
        if (businessUnit === self.userData.businessUnit && haveAccessPermission) {
            this.uiRouter.stateService.go(navigateToState, { "data": { "params": params } } );
        } else if (businessUnit === self.userData.businessUnit && !haveAccessPermission) {
            self.warningMessage = self.vari[0].NO_ACCESS;
            this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return;
        }
    }

    checkNavigatePermissionToState(menuAccessMap, menuItem) {
        let self = this;
        return (!self.isNullOrEmpty(menuAccessMap) && !self.isNullOrEmpty(menuItem)
            && menuAccessMap[menuItem] && menuAccessMap[menuItem].accessType !== 'N');
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.isWorkAssignmentDataEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}

//TODO SFEDashboardSkillsDataDTO