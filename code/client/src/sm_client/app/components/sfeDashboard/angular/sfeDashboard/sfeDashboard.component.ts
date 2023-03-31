import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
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

@Component({
    selector: 'sfe-dashboard',
    templateUrl: './sfeDashboard.html',
})

export class SfeDashboard extends BaseComponentController implements OnInit, OnDestroy{
    sfeDashboardService: SfeDashboardService;
    dataService: DataService;
    domain: SfeDashboardDomain;
    messageDialogBoxAngularService: MessageDialogBoxAngularService;
    uiRouter: UIRouter;
    vari: any[];

    isModified: boolean;
    isWorkAssignmentDataEdited: boolean;
    recentActivityGridContainter: string;
    recentActivityGridGenericName: string;
    recentActivityGridCanEdit: boolean;
    recentActivityGridCanDelete: boolean;
    sfeDashboardGridContainer: string;
    sfeDashboardGridGenericName: string;
    sfeDashboardGridCanEdit: boolean;
    sfeDashboardGridCanDelete:boolean;
    ncActivityGridContainter: string;
    ncActivityGridGenericName: string;
    ncActivityGridCanEdit: boolean;
    ncActivityGridCanDelete: boolean;
    operatorSkillsGridContainter: string;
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

    workAssignmentsGridConfig: TipGridConfig<any>;
    operatorStatusGridConfig: TipGridConfig<any>;
    recentActivityGridConfig: TipGridConfig<any>;
    ncActivityGridConfig: TipGridConfig<any>;
    operatorSkillsGridConfig: TipGridConfig<any>;

    operatorData: any;
    @ViewChild('workAssignmentsDataGrid') workAssignmentsDataGrid: GridComponent;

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

        this.recentActivityGridContainter = 'sfeRecentActivityGridContainer';
        this.recentActivityGridGenericName = 'sfeRecentActivityGrid';
        this.recentActivityGridCanEdit = false;
        this.recentActivityGridCanDelete = true;

        this.sfeDashboardGridContainer = 'sfeDashboardGridContainer';
        this.sfeDashboardGridGenericName = 'sfeDashboardGrid';
        this.sfeDashboardGridCanEdit = false;
        this.sfeDashboardGridCanDelete = true;

        this.ncActivityGridContainter = 'sfeNcActivityGridContainer';
        this.ncActivityGridGenericName = 'sfeNcActivityGridGenericName';
        this.ncActivityGridCanEdit = true;
        this.ncActivityGridCanDelete = false;

        this.operatorSkillsGridContainter = 'sfeOperatorSkillsGridContainer';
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
        this.currentSelectedOperatorFromOperatorGrid = null;
        this.selectedInterval = "7D";

        // this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', ()=> {
        //     self.vari = self.dataService.returnLanguage();
        //     self.workAssignmentsGridConfig = self.getWorkAssignmentsGridConfig(self);
        //     self.operatorStatusGridConfig = self.getOperatorStatusGridConfig(self);
        //     self.recentActivityGridConfig = self.getRecentActivityGridConfig(self);
        //     self.ncActivityGridConfig = self.getNcActivityGridConfig(self);
        //     self.operatorSkillsGridConfig = self.getOperatorSkillsGridConfig(self);
        // });

        // if (self.vari) {
        //     self.workAssignmentsGridConfig = self.getWorkAssignmentsGridConfig(self);
        //     self.operatorStatusGridConfig = self.getOperatorStatusGridConfig(self);
        //     self.recentActivityGridConfig = self.getRecentActivityGridConfig(self);
        //     self.ncActivityGridConfig = self.getNcActivityGridConfig(self);
        //     self.operatorSkillsGridConfig = self.getOperatorSkillsGridConfig(self);
        // }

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
        // this.loadWorkAssignments();
        // this.loadOperatorStatusGrid();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    Activate() {
        this.operatorData = this.domain.operatorData;
    }

    // getOperatorStatusGridConfig(self) {
    //     let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
    //     gridConfig.columns = this.sfedashboardService.getOperatorStatusGridColumns(this.vari[0], self, this.scope, self.$compile );
    //     gridConfig.editing = {
    //         "mode": 'cell'
    //     };
    //     gridConfig.rowDragging = {
    //         "allowReordering": false
    //         // "onReorder":       function(e) {
    //         //     self.reorderTrendGrid(e.toIndex, e.fromIndex, self);
    //         // }
    //     };
    //     let superOnContentReady = gridConfig.onContentReady;
    //     gridConfig.onContentReady = (e) => {
    //         $log.info('onContentReady', e);
    //         superOnContentReady(e);
    //     };

    //     gridConfig.height = 300;

    //     gridConfig.onRowClick = (e) => {
    //         $log.info('onRowClick', e);
    //         this.currentSelectedOperatorFromOperatorGrid = lodash.get(e, 'data.operator');
    //         this.loadGridsDataForSelectedTimeFrame();
    //     };

    //     gridConfig.onCellClick = (e) => {
    //         if ((e.data && e.data.operator != null)) {
    //             e.component.columnOption("operator", "allowEditing", true);
    //         } else {
    //             e.component.columnOption("operator", "allowEditing", false);
    //         }
    //     };

    //     gridConfig.stateStoring = initGridStateStoring(self, self.sfeDashboardGridContainer, self.sfeDashboardGridGenericName);
    //     gridConfig.onToolbarPreparing = ( e ) => {
    //         getToolBarConfig( e, self, self.sfeDashboardGridContainer, self.sfeDashboardGridGenericName, self.gridConfigList, self.vari[0] );
    //     };
    //     return gridConfig;
    // }

    // getRecentActivityGridConfig(self) {
    //     let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
    //     gridConfig.columns = this.sfedashboardService.getOperatorRecentActivityGridColumns(this.vari[0], self, this.scope, self.$compile);

    //     gridConfig.rowDragging = {
    //         "allowReordering": false,
    //         // "onReorder":       function(e) {
    //         //     self.reorderRecentActivityGrid(e.toIndex, e.fromIndex, self);
    //         // }
    //     };
    //     let superOnContentReady = gridConfig.onContentReady;
    //     gridConfig.onContentReady = (e) => {
    //         $log.info('onContentReady', e);
    //         superOnContentReady(e);
    //     };
    //     gridConfig.height = 500;
    //     gridConfig.stateStoring = initGridStateStoring(self, self.recentActivityGridContainter, self.recentActivityGridGenericName);
    //     gridConfig.onToolbarPreparing = ( e ) => {
    //         getToolBarConfig( e, self, self.recentActivityGridContainter, self.recentActivityGridGenericName, self.gridConfigList, self.vari[0] );
    //     };
    //     return gridConfig;
    // }

    // getNcActivityGridConfig(self) {
    //     let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
    //     gridConfig.columns = this.sfedashboardService.getOperatorNcActivityGridColumns(this.vari[0], self, this.scope, self.$compile);

    //     gridConfig.rowDragging = {
    //         "allowReordering": false,
    //         // "onReorder":       function(e) {
    //         //     self.reorderRecentActivityGrid(e.toIndex, e.fromIndex, self);
    //         // }
    //     };
    //     let superOnContentReady = gridConfig.onContentReady;
    //     gridConfig.onContentReady = (e) => {
    //         $log.info('onContentReady', e);
    //         superOnContentReady(e);
    //     };
    //     gridConfig.height = 500;
    //     gridConfig.stateStoring = initGridStateStoring(self, self.ncActivityGridContainter, self.ncActivityGridGenericName);
    //     gridConfig.onToolbarPreparing = ( e ) => {
    //         getToolBarConfig( e, self, self.ncActivityGridContainter, self.ncActivityGridGenericName, self.gridConfigList, self.vari[0] );
    //     };
    //     return gridConfig;
    // }

    // getOperatorSkillsGridConfig(self) {
    //     let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
    //     gridConfig.columns = this.sfedashboardService.getOperatorSkillsGridColumns(this.vari[0], self, this.scope, self.$compile);
    //     gridConfig.columnAutoWidth = true;
    //     gridConfig.wordWrapEnabled = true;
    //     gridConfig.selection = { "mode": 'single' };
    //     gridConfig.export = {
    //         "enabled": true
    //     };
    //     gridConfig.paging = {
    //         "enabled": false
    //     };
    //     gridConfig.scrolling = {
    //         "mode": "virtual"
    //     };
    //     gridConfig.rowDragging = {
    //         "allowReordering": false,
    //         // "onReorder":       function(e) {
    //         //     self.reorderRecentActivityGrid(e.toIndex, e.fromIndex, self);
    //         // }
    //     };
    //     let superOnContentReady = gridConfig.onContentReady;
    //     gridConfig.onContentReady = (e) => {
    //         $log.info('onContentReady', e);
    //         superOnContentReady(e);
    //     };
    //     gridConfig.height = 300;
    //     gridConfig.stateStoring = initGridStateStoring(self, self.operatorSkillsGridContainter, self.operatorSkillsGridGenericName);
    //     gridConfig.onToolbarPreparing = ( e ) => {
    //         getToolBarConfig( e, self, self.operatorSkillsGridContainter, self.operatorSkillsGridGenericName, self.gridConfigList, self.vari[0] );
    //     };
    //     return gridConfig;
    // }

    // getWorkAssignmentsGridConfig(self) {
    //     let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
    //     gridConfig.columns = this.sfedashboardService.getWorkAssignmentsGridColumns(this.vari[0], self, this.scope, self.$compile);
    //     gridConfig.columnAutoWidth = true;
    //     gridConfig.wordWrapEnabled = true;
    //     gridConfig.selection = { "mode": 'single' };
    //     gridConfig.export = {
    //         "enabled": true
    //     };
    //     gridConfig.paging = {
    //         "enabled": false
    //     };
    //     gridConfig.scrolling = {
    //         "mode": "virtual"
    //     };

    //     gridConfig.rowDragging = {
    //         "allowReordering": false,
    //         // "onReorder":       function(e) {
    //         //     self.reorderRecentActivityGrid(e.toIndex, e.fromIndex, self);
    //         // }
    //     };
    //     gridConfig.editing = {
    //         "mode":          'cell',
    //         "allowUpdating": false,
    //     };
    //     let superOnContentReady = gridConfig.onContentReady;
    //     gridConfig.onContentReady = (e) => {
    //         $log.info('onContentReady', e);
    //         superOnContentReady(e);
    //         if (this.workAssignmentsGridData && this.workAssignmentsGridData.length > 0) {
    //             let selectedRowKeys = e.component.getSelectedRowKeys();
    //             let lastSelectedRow = this.currentSelectedWorkAssignmentRecord;
    //             if (selectedRowKeys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
    //                 e.component.selectRowsByIndexes(0);
    //                 this.currentSelectedWorkAssignmentRecord = e.component.getSelectedRowsData()[0];
    //             } else {
    //                 e.component.selectRows(this.currentSelectedWorkAssignmentRecord, false);
    //             }
    //         }
    //     };

    //     gridConfig.onSelectionChanged = (e) => {
    //         if (e.selectedRowKeys.length > 0) {
    //             if (!this.isWorkAssignmentDataEdited) {
    //                 this.currentSelectedWorkAssignmentRecord = e.selectedRowKeys[0];
    //             } else if (this.currentSelectedWorkAssignmentRecord != e.selectedRowKeys[0]) {
    //                 e.component.selectRows([ this.currentSelectedWorkAssignmentRecord ], false);
    //             }
    //         }
    //     };

    //     gridConfig.onRowClick = (e) => {
    //         $log.info('onRowClick', e);
    //         if (!this.isWorkAssignmentDataEdited && e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
    //             this.currentSelectedWorkAssignmentRecord = e.data;
    //             this.changeSelectedRow();
    //         }
    //     };

    //     gridConfig.onEditingStart = (e) => {
    //         if (this.currentSelectedWorkAssignmentRecord != e.data && this.isWorkAssignmentDataEdited) {
    //             e.cancel = true;
    //         } else {
    //             this.currentSelectedWorkAssignmentRecord = e.data;
    //             this.changeSelectedRow();
    //         }
    //     };

    //     gridConfig.onEditorPreparing = (e) => {
    //         $log.info('onEditorPreparing', e);
    //         if (e.dataField == 'operator' && e.row && e.row.rowType == 'data') {
    //             e.editorOptions.onValueChanged = (args) => {
    //                 e.row.data.operator = args.value;
    //                 this.dataChanged();
    //             };
    //         }
    //     };

    //     gridConfig.height = 300;
    //     gridConfig.stateStoring = initGridStateStoring(self, self.workAssignmentsGridContainer, self.workAssignmentsGridGenericName);
    //     gridConfig.onToolbarPreparing = ( e ) => {
    //         getToolBarConfig( e, self, self.workAssignmentsGridContainer, self.workAssignmentsGridGenericName, self.gridConfigList, self.vari[0] );
    //     };
    //     return gridConfig;
    // }

    // intervalForRetrivingGridsData(interval) {
    //     this.selectedInterval = interval;
    //     this.loadGridsDataForSelectedTimeFrame();
    // }

    // loadOperatorStatusGrid() {
    //     var self = this;
    //     let params = {
    //         "loginid":      this.userData.loginId,
    //         "businessUnit": this.userData.businessUnit,
    //         "interval":     "3M"
    //     };
    //     self.operatorClicked = true;
    //     this.sfedashboardService.getOperatorStatus(params).then(data => {
    //         if (data.message) {
    //             this.warningMessage = data.message;
    //             angular.element("#warningMess").modal("show");
    //         } else if (data.sfeOperatorDataList) {
    //             self.operatorGridData = data.sfeOperatorDataList;
    //         }
    //     });
    // }
    // loadWorkAssignments() {
    //     var self = this;
    //     this.isWorkAssignmentDataEdited = false;
    //     let params = {
    //         "loginid":      this.userData.loginId,
    //         "businessUnit": this.userData.businessUnit,
    //         "interval":     "3M"
    //     };
    //     this.sfedashboardService.getWorkAssignments(params).then(data => {
    //         if (data.message) {
    //             this.warningMessage = data.message;
    //             angular.element("#warningMess").modal("show");
    //         } else if (data.sfeWorkAssignmentsDataList) {
    //             this.isWorkAssignmentDataEdited = false;
    //             //  this.operatorData.operatorPk = data.sfeWorkAssignmentsDataList.setWorkOrderOperationStepsPk;
    //             self.workAssignmentsGridData = data.sfeWorkAssignmentsDataList;
    //         }
    //     });
    // }

    // skillPersonnelFindFormGridClickOK(skillPersonnelData) {
    //     angular.element("#skillPersonnelQuery").modal("hide");
    //     let rowIndex = this.currentSelectedWorkAssignmentRecord ? this.workAssignmentsGridData.indexOf(this.currentSelectedWorkAssignmentRecord) : -1;
    //     if (skillPersonnelData && rowIndex > -1) {
    //         this.workAssignmentsGridData[rowIndex].operator = skillPersonnelData.loginId;
    //         this.dataChanged();
    //         this.changeSelectedRow();
    //     }
    // }

    // changeSelectedRow() {
    //     let dataGrid = getGridInstance(this.workAssignmentsGridContainer);
    //     dataGrid.selectRows(this.currentSelectedWorkAssignmentRecord, false);
    // }

    dataChanged () {
        this.isWorkAssignmentDataEdited = true;
    }

    // cancelChange() {
    //     this.loadWorkAssignments();
    // }

    // loadGridsDataForSelectedTimeFrame() {
    //     this.scope.IsVisible = true;
    //     let params = {
    //         "loginid":      this.currentSelectedOperatorFromOperatorGrid,
    //         "businessUnit": this.userData.businessUnit,
    //         "interval":     this.selectedInterval
    //     };
    //     //Load operator related grids one by one
    //     let promise1 = this.getOperatorRecentActivity(params);
    //     let promise2 = this.getOperatorNcActivity(params);
    //     let promise3 = this.getOperatorSkills(params);

    //     Promise.all([ promise1, promise2, promise3 ]).then(data => {
    //         $log.info('Operator Dashboard Grid: ', data);
    //     });
    // }

    // loadOperatorGrid(rowIndex, operator) {
    //     var self = this;
    //     this.scope.IsVisible = true;
    //     let datagrid = getGridInstance(this.sfeDashboardGridContainer);
    //     let key = datagrid.getKeyByRowIndex(rowIndex);
    //     if (key) {
    //         datagrid.byKey(key).then(data => {
    //             setTimeout(() => { // Timeout will push the execution until find form is loaded in DOM
    //                 let params = {
    //                     "loginid":      data[operator],
    //                     "businessUnit": this.userData.businessUnit
    //                 };
    //                 //Load operator related grids one by one
    //                 let promise1 = this.getOperatorRecentActivity(params);
    //                 let promise2 = this.getOperatorNcActivity(params);
    //                 let promise3 = this.getOperatorSkills(params);

    //                 Promise.all([ promise1, promise2, promise3 ]).then(data => {
    //                     $log.info('Operator Dashboard Grid: ', data);
    //                 });
    //             }, 0);
    //         });
    //     }
    // }

    // getOperatorRecentActivity(params) {
    //     var self = this;
    //     this.scope.IsVisible = true;
    //     this.sfedashboardService.getOperatorRecentActivity(params).then(data => {
    //         if (data.message) {
    //             this.warningMessage = data.message;
    //             angular.element("#warningMess").modal("show");
    //         } else if (data.sfeRecentActivityDataList) {
    //             self.recentActivityGridData = data.sfeRecentActivityDataList;
    //         }
    //     });
    // }
    // getOperatorNcActivity(params) {
    //     var self = this;
    //     this.scope.IsVisible = true;
    //     this.sfedashboardService.getOperatorNcActivity(params).then(data => {
    //         if (data.message) {
    //             this.warningMessage = data.message;
    //             angular.element("#warningMess").modal("show");
    //         } else if (data.sfeNcActivityDataList) {
    //             self.operatorNCGridData = data.sfeNcActivityDataList;
    //         }
    //     });
    // }
    // getOperatorSkills(params) {
    //     var self = this;
    //     this.scope.IsVisible = true;
    //     this.sfedashboardService.getOperatorSkills(params).then(data => {
    //         if (data.message) {
    //             this.warningMessage = data.message;
    //             angular.element("#warningMess").modal("show");
    //         } else if (data.sfeSkillsDataList) {
    //             self.operatorSkillsGridData = data.sfeSkillsDataList;
    //         }
    //     });
    // }

    // drilldownOperator() {
    //     this.findFormLoaded.infoDrillDown = true;
    //     setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
    //         this.viewInfoDrilldown(this.domain.getOperatorRecord().operator, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    //     }, 0);
    // }

    // openSkillPersonnelFindFormModal(workAssignmentPk) {
    //     this.findFormLoaded.skillPersonnelFindForm = true;
    //     let currentRecordPk = lodash.get(this, 'currentSelectedWorkAssignmentRecord.workOrderOperationStepsPk');
    //     if (this.isWorkAssignmentDataEdited && currentRecordPk != workAssignmentPk) {
    //         return;
    //     }
    //     this.currentSelectedWorkAssignmentRecord = this.workAssignmentsGridData.find(item => item.workOrderOperationStepsPk == workAssignmentPk);

    //     let params = {
    //         "skillLevelList":     this.getSkillLevelListFromCommaSeparatedString(this.currentSelectedWorkAssignmentRecord.skillsRequired),
    //         "businessUnit":       this.userData.businessUnit,
    //         "operationType":      this.currentSelectedWorkAssignmentRecord.operationType,
    //         "isFromSfeDashboard": true
    //     };
    //     this.timeout( () => {
    //         openSkillPersonnelFindForm(this, params);
    //     }, 0);
    // }

    // clearOperatorInWorkAssignmentGrid(workAssignmentPk) {
    //     let currentRecordPk = lodash.get(this, 'currentSelectedWorkAssignmentRecord.workOrderOperationStepsPk');
    //     if (this.isWorkAssignmentDataEdited && currentRecordPk != workAssignmentPk) {
    //         return;
    //     }
    //     this.currentSelectedWorkAssignmentRecord = this.workAssignmentsGridData.find(item => item.workOrderOperationStepsPk == workAssignmentPk);
    //     this.currentSelectedWorkAssignmentRecord.operator = null;
    //     this.isWorkAssignmentDataEdited = true;
    //     this.changeSelectedRow();
    // }

    // saveSfeOperator() {
    //     this.saveSfeOperatorData();
    // }

    // saveSfeOperatorData() {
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
    //             this.messageDialogBoxAngularService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
    //             deferred.resolve(false);
    //         } else {
    //             this.loadWorkAssignments();
    //         }
    //     });
    //     return deferred.promise;
    // }

    // saveAndNavBack() {
    //     let dataGrid = this.workAssignmentsDataGrid.getGridInstance();
    //     let selectedRows = dataGrid.getSelectedRowsData();
    //     dataGrid.saveEditData().then(() => {
    //         this.saveSfeOperator(selectedRows).then((data) => {
    //             if (data) {
    //                 this.navBackToSfeDashboard();
    //             }
    //         });
    //     });
    // }

    cancelAndNavBack() {
        this.isModified = false;
        this.navBackToSfeDashboard();
    }

    navBackToSfeDashboard() {//TODO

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

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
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