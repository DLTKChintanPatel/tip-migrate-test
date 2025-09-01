import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
// TODO: Fix hlog import - import $log from "hlog";
import { SfeDashboardDomain } from "./sfeDashboard.domain";
import { SfeDashboardService } from "./sfeDashboard.service";
import BaseComponentController from "../baseComponent.controller";
import * as lodash from 'lodash';
import Globalize from "jquery/globalize";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { SFEDashboardOperatorDataDTO } from "src/sm_client/app/common/dataservice/dto/sFEDashboardOperatorDataDTO.model";
import { SFEDashboardOperatorRequestDTO } from "src/sm_client/app/common/dataservice/dto/sFEDashboardOperatorRequestDTO.model";
import { SFEDashboardWorkAssignmentsDataDTO } from "src/sm_client/app/common/dataservice/dto/sFEDashboardWorkAssignmentsDataDTO.model";
import { hideModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { SFEDashboardRecentActivityDataDTO } from "src/sm_client/app/common/dataservice/dto/sFEDashboardRecentActivityDataDTO.model";
import { SFEDashboardNcActivityDataDTO } from "src/sm_client/app/common/dataservice/dto/sFEDashboardNcActivityDataDTO.model";
import { SFEDashboardSkillsDataDTO } from "src/sm_client/app/common/dataservice/dto/sFEDashboardSkillsDataDTO.model";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { SkillPersonnelFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/skillPersonnelFindForm/skillPersonnelFindForm.component";
import { LoginIdFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { isNullOrEmpty, isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';

@Component({
    selector: 'sfe-dashboard',
    templateUrl: './sfeDashboard.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ]
})

export class SfeDashboard extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit{
    sfeDashboardService: SfeDashboardService;
    angularDataService: AngularDataService;
    domain: SfeDashboardDomain;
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
    reqLoginId: any;
    viewSupervised: boolean;
    currentSelectedOperatorFromOperatorGrid: string;
    operatorData: any;
    selectedInterval: string;

    workAssignmentsGridConfig: TipGridConfig<SFEDashboardWorkAssignmentsDataDTO>;
    operatorStatusGridConfig: TipGridConfig<SFEDashboardOperatorDataDTO>;
    recentActivityGridConfig: TipGridConfig<SFEDashboardRecentActivityDataDTO>;
    ncActivityGridConfig: TipGridConfig<SFEDashboardNcActivityDataDTO>;
    operatorSkillsGridConfig: TipGridConfig<SFEDashboardSkillsDataDTO>;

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
    currentSelectedWorkAssignmentRecord: SFEDashboardWorkAssignmentsDataDTO;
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

    operatorAssignLoginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set LoginIdFindFormInit(
        e: LoginIdFindFormComponent
    ) {
        this.operatorAssignLoginIdFindForm.componentSetter(e);
    }

    constructor(sfeDashboardService: SfeDashboardService, angularDataService: AngularDataService, sfeDashboardDomain: SfeDashboardDomain, tipSharedService: TipSharedService, private router: Router) {
        super("sfeDashboard", angularDataService, tipSharedService.navigationService, sfeDashboardDomain, tipSharedService);
        
        this.sfeDashboardService = sfeDashboardService;
        this.angularDataService = angularDataService;
        this.domain = sfeDashboardDomain;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        $("#dashboard").addClass("active");
        this.userData = this.angularDataService.getUser().getUserData();
        this.domain.allowDashboardConfig = (this.userData.consolidatedSecurityGroup.allowDashboardConfig == "T");
        // TODO: Fix hlog usage - $log.info("LoggedIn UserId", this.userData.loginId);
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

        this.reqLoginId = this.userData.loginId;
        this.viewSupervised = false;
        this.IsVisible = false;
        this.currentSelectedOperatorFromOperatorGrid = null;
        this.selectedInterval = "7D";

        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', ()=> {
            self.vari = self.angularDataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, 'tip:logout', (event) => {
            // TODO: Fix hlog usage - $log.info("dashboard tip:logout", event);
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
        this.sfeDashboardGridHelper = new GridHelper(this.angularDataService, this.sfeDashboardGridContainer, this.sfeDashboardGridGenericName, this.sfeDashboardDataGrid.getGridInstance());
        this.recentActivityGridHelper = new GridHelper(this.angularDataService, this.recentActivityGridContainer, this.recentActivityGridGenericName, this.recentActivityDataGrid.getGridInstance());
        this.ncActivityGridHelper = new GridHelper(this.angularDataService, this.ncActivityGridContainer, this.ncActivityGridGenericName, this.ncActivityDataGrid.getGridInstance()); 
        this.operatorSkillsGridHelper = new GridHelper(this.angularDataService, this.operatorSkillsGridContainer, this.operatorSkillsGridGenericName, this.operatorSkillsDataGrid.getGridInstance()); 
        this.workAssignmentsGridHelper = new GridHelper(this.angularDataService, this.workAssignmentsGridContainer, this.workAssignmentsGridGenericName, this.workAssignmentsDataGrid.getGridInstance()); 
        
        let self = this;

        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', ()=> {
            self.vari = self.angularDataService.returnLanguage();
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
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
        };

        gridConfig.height = 300;

        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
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
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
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
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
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
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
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
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            if (this.workAssignmentsGridData && this.workAssignmentsGridData.length > 0) {
                let selectedRowKeys = e.component.getSelectedRowKeys();
                let lastSelectedRow = this.currentSelectedWorkAssignmentRecord;
                if (selectedRowKeys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    this.currentSelectedWorkAssignmentRecord = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows([this.currentSelectedWorkAssignmentRecord], false);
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
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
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
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);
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

    intervalForRetrivingGridsData(interval: string) {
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
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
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
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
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
        dataGrid.selectRows([this.currentSelectedWorkAssignmentRecord], false);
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
        let promise1 = this.getOperatorRecentActivity(params); 
        let promise2 = this.getOperatorNcActivity(params);
        let promise3 = this.getOperatorSkills(params);

        Promise.all([ promise1, promise2, promise3 ]).then(data => {
            // TODO: Fix hlog usage - $log.info('Operator Dashboard Grid: ', data);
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
                        // TODO: Fix hlog usage - $log.info('Operator Dashboard Grid: ', data);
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
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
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
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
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
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else if (data.sfeSkillsDataList) {
                self.operatorSkillsGridData = data.sfeSkillsDataList;
            }
        });
    }

    drilldownOperator() {
        this.infoDrillDown.loadComponent().then(element => {
            element.viewInfoDrilldown(this.domain.getOperatorRecord().operator, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        })
    }

    getOperatorAssignment(workAssignmentPk){
        setTimeout( () => {
            // clicking the find form ellipsis doesn't trigger the onRowClick event until after this method is called, 
            //so we need to delay to allow the selected row to update
            this.findOperatorAssignment(workAssignmentPk);
            }, 100);

    }
    findOperatorAssignment(workAssignmentPk) {
        let currentRecordPk = lodash.get(this, 'currentSelectedWorkAssignmentRecord.workOrderOperationStepsPk');
        if (this.isWorkAssignmentDataEdited && currentRecordPk != workAssignmentPk) {
            return;
        }
        let skillLevelList = this.getSkillLevelListFromCommaSeparatedString(this.currentSelectedWorkAssignmentRecord.skillsRequired);
        if (!isObjectNullOrEmpty(skillLevelList)) {
            this.openSkillPersonnelFindFormModal(workAssignmentPk);
        } else {
            this.showLoginFindFormModal();
        }
    }

    openSkillPersonnelFindFormModal(workAssignmentPk) {
        this.currentSelectedWorkAssignmentRecord = this.workAssignmentsGridData.find(item => item.workOrderOperationStepsPk == workAssignmentPk);

        let params = {
            "skillLevelList":     this.getSkillLevelListFromCommaSeparatedString(this.currentSelectedWorkAssignmentRecord.skillsRequired),
            "businessUnit":       this.userData.businessUnit,
            "operationType":      this.currentSelectedWorkAssignmentRecord.operationType,
            "isFromSfeDashboard": true,
            "supervisor":         this.userData.loginId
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
        return this.saveSfeOperatorData();
    }

    saveSfeOperatorData() {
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

        return firstValueFrom(this.sfeDashboardService.saveSfeOperator(request)).then(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return Promise.resolve(false);
            } else {
                this.loadWorkAssignments();
                return Promise.resolve(true);
            }
        });
    }

    saveAndNavBack() {
        let dataGrid = this.workAssignmentsDataGrid.getGridInstance();
        dataGrid.saveEditData().then(() => {
            this.saveSfeOperator().then((data) => {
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

    //the old JS code does have any implemented method named navBackToSfeDashboard
    navBackToSfeDashboard() {
    }

    setLanguage() {
        this.vari = this.angularDataService.returnLanguage();
    }

    getSkillLevelListFromCommaSeparatedString(skillLevelString) {
        let skillLevelList = [];
        if (!isNullOrEmpty(skillLevelString)) {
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
            this.router.navigate([this.navigationService.getRouteForState(navigateToState)], { queryParams: { "data": { "params": params } } });
        } else if (businessUnit === self.userData.businessUnit && !haveAccessPermission) {
            self.warningMessage = self.vari[0].NO_ACCESS;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return;
        }
    }

    checkNavigatePermissionToState(menuAccessMap, menuItem) {
        return (!isNullOrEmpty(menuAccessMap) && !isNullOrEmpty(menuItem)
            && menuAccessMap[menuItem] && menuAccessMap[menuItem].accessType !== 'N');
    }

    showLoginFindFormModal() {
        let params = {
            supplierSiteCodeMap: this.userData.supplierSiteCodeMap,
            supervisor         : this.userData.loginId
        };
        this.operatorAssignLoginIdFindForm.loadComponent().then((element) => {
            element.showFindForm(params, false);
        });
    }

    operatorAssignLoginIdFindFormGridClickOK(selectedRows) {
        let rowIndex = this.currentSelectedWorkAssignmentRecord ? this.workAssignmentsGridData.indexOf(this.currentSelectedWorkAssignmentRecord) : -1;
        if (selectedRows && selectedRows.length > 0 && rowIndex > -1) {
            this.workAssignmentsGridData[rowIndex].operator = selectedRows[0].loginId;
            this.dataChanged();
            this.changeSelectedRow();
        }
        hideModal("#loginIdQuery");
    }
}// Missing CommonModule export
