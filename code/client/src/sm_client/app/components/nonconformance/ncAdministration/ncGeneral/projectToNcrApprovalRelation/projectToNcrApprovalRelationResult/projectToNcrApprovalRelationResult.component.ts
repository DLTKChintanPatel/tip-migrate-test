// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ProjectToNcrApprovalRelationResultService } from './projectToNcrApprovalRelationResult.service';
import { ProjectToNcrApprovalRelationDomain } from '../projectToNcrApprovalRelation.domain';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { ProjectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/projectListRequestDTO.model';
import { ProjectNcrApprovalRelDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/projectNcrApprovalRelDeleteRequestDTO.model';
import * as lodash from 'lodash';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { ProjectLoginRelDTO } from 'src/sm_client/app/common/dataservice/dto/projectLoginRelDTO.model';
import { NcGeneralProjectDataDTO } from 'src/sm_client/app/common/dataservice/dto/ncGeneralProjectDataDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';
import { TipLoginIdFindFormModule } from 'src/sm_client/app/components/tipBasicComponents/tip-login-id-find-form/tip-login-id-find-form.module';

@Component({
    selector: 'project-to-ncr-approval-relation-form-view',
    templateUrl: './projectToNcrApprovalRelationResult.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule,
        TipLoginIdFindFormModule
    ],
    
})
export class ProjectToNcrApprovalRelationResult extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    projectToNcrApprovalRelationResultService: ProjectToNcrApprovalRelationResultService;
    angularDataService: AngularDataService;
    domain: ProjectToNcrApprovalRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newProjectToNcrApprovalRelationRecord: ProjectLoginRelDTO;
    record: NcGeneralProjectDataDTO;
    vari: any[];
    loginIdFindFormComponent = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    readOnly: boolean;
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindFormComponent.componentSetter(element);
    }
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    projectToNcrApprovalRelationGridData: ProjectLoginRelDTO[];
    gridDataCopyBeforeInserting: ProjectLoginRelDTO[];
    oldRecord: ProjectLoginRelDTO;
    gridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    relationDataEdited: boolean;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    multiSelectLoginIdFindForm: boolean;
    newRec: number;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<ProjectLoginRelDTO>;
    selectedRelationIndex: number;
    selectedRelation: ProjectLoginRelDTO;
    selectedRelationCopy: ProjectLoginRelDTO;
    LocationGridkey: any;

    constructor(projectToNcrApprovalRelationResultService: ProjectToNcrApprovalRelationResultService,
            projectToNcrApprovalRelationDomain: ProjectToNcrApprovalRelationDomain, tipSharedService: TipSharedService) {
        super("projectToNcrApprovalRelationResult", tipSharedService.angularDataService, tipSharedService.navigationService, projectToNcrApprovalRelationDomain, tipSharedService);

        this.projectToNcrApprovalRelationResultService = projectToNcrApprovalRelationResultService;
        this.domain = projectToNcrApprovalRelationDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();

        this.projectToNcrApprovalRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.PROJECT_TO_NCR_APPROVAL_RELATION_RESULT_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PROJECT_TO_NCR_APPROVAL_RELATION_RESULT_GRID_GENERIC_NAME;
        this.gridConfig = this.getListGridConfigs();

        if (this.domain.currentSelectedRecord) {
            this.loadProjectToNcrApprovalData();
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectLoginIdFindForm = false;
        this.newRec = 0;
    }

    ngAfterViewInit() : void {
        this.gridConfig = this.getListGridConfigs();
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, 
                this.gridGenericName, this.dataGrid.getGridInstance());
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    projectCodeChanged(): void {
        let self = this;
        self.projectToNcrApprovalRelationGridData = self.domain.projectNcrApprovalData;
        if (self.projectToNcrApprovalRelationGridData && self.projectToNcrApprovalRelationGridData.length > 0) {
            self.selectedRelationIndex = 0;
            self.selectedRelation = self.projectToNcrApprovalRelationGridData[self.selectedRelationIndex];
            let dataGrid = this.dataGrid.getGridInstance();
            dataGrid.selectRows([self.selectedRelation], false);
        }
        self.relationDataEdited = false;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean  {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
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

    recordChanged(record: NcGeneralProjectDataDTO) : void {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
        this.getProjectData(record);
    }

    loadProjectToNcrApprovalData() : void {
        let params : ProjectListRequestDTO = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            "project":      this.domain.currentSelectedRecord.project,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.projectToNcrApprovalRelationResultService.getProjectNcrApprovalData(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('projectNcrApprovalData: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.projectNcrApprovalData) {
                        this.domain.projectNcrApprovalData = data.projectNcrApprovalData;
                    } else {
                        this.domain.projectNcrApprovalData = [];
                    }
                    this.projectToNcrApprovalRelationGridData = this.domain.projectNcrApprovalData;
                    this.dataGrid.getGridInstance().refresh();
                }
            });
    }

    addLoginIdlRelation() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit,
            "ncProLogPk":       0
        };
        this.projectToNcrApprovalRelationGridData.push(params);
        this.selectedRelationIndex = this.projectToNcrApprovalRelationGridData.length - 1;
        this.selectedRelation = this.projectToNcrApprovalRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
    }

    deleteLoginIdRelation() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO)
        .then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.modelClickYes();
            }
        });
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params : ProjectNcrApprovalRelDeleteRequestDTO = {
            "ncProLogPk":   this.selectedRelation.ncProLogPk,
            "ncProject":    this.domain.currentSelectedRecord.project,
            "queryLbu":     this.domain.queryData.usingChildren,
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,

        };
        this.projectToNcrApprovalRelationResultService.deleteProjectToNcrApprovalCode(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.projectToNcrApprovalRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.projectToNcrApprovalRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.projectToNcrApprovalRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.projectToNcrApprovalRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = this.dataGrid.getGridInstance();
                    dataGrid.selectRows([this.selectedRelation], false);
                }
                this.projectToNcrApprovalRelationGridData = data.projectNcrApprovalData;
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    saveLoginIdRelation() {
        let data = [];
        let param = {
            "ncProLogPk":   this.selectedRelation.ncProLogPk,
            "loginid":      this.selectedRelation.loginid ? this.selectedRelation.loginid : null,
            "businessUnit": this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectLoginIdFindForm) {
            this.saveProjectToNcrApprovalRel(data);
        }
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.projectToNcrApprovalRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.projectToNcrApprovalRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.projectToNcrApprovalRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.projectToNcrApprovalRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = this.dataGrid.getGridInstance();
                dataGrid.selectRows([this.selectedRelation], false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.projectToNcrApprovalRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = self.projectToNcrApprovalRelationResultService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            let keys = e.component.getSelectedRowKeys();
            if (self.projectToNcrApprovalRelationGridData && self.projectToNcrApprovalRelationGridData.length > 0) {
                if (keys.length == 0 && !self.newRec) {
                    e.component.selectRowsByIndexes([0]);
                    self.selectedRelationIndex = 0;
                    self.selectedRelation = self.projectToNcrApprovalRelationGridData[self.selectedRelationIndex];
                } else {
                    e.component.selectRowsByIndexes([self.newRec]);
                }
            } else {
                self.selectedRelation = null;
                self.disableDeleteButton = true;
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.projectToNcrApprovalRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.projectToNcrApprovalRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.selectedRelationIndex]);
            }
            if (!(e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
                e.component.columnOption("loginid", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("loginid", "allowEditing", true);
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.isViewOnly()) {
                self.disableDeleteButton = true;
                e.component.columnOption("loginid", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("loginid", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.projectToNcrApprovalRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([self.newRec]);
            } 
            if (!self.relationDataEdited) {
                self.selectedRelationCopy = lodash.cloneDeep(self.selectedRelation);
            }
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            var index = self.projectToNcrApprovalRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.ncProLogPk = e.data.ncProLogPk;
            self.gridDataCopyBeforeInserting = lodash.cloneDeep(self.projectToNcrApprovalRelationGridData);
        };

        gridConfig.onEditorPreparing = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);

            if (e.dataField == "loginid" && e.parentType == 'dataRow') {
                e.editorOptions.onValueChanged = function (args) {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.loginid = args.value;
                    self.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    //Find Form Start
    openGridloginIdFindForm(index) {
        let datagrid = this.dataGrid.getGridInstance();
        this.LocationGridkey = datagrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.projectToNcrApprovalRelationGridData);
        this.oldRecord = this.LocationGridkey;

        this.multiSelectLoginIdFindForm = false;
        this.loginIdFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm(null,false);
        });
    }

    openLoginIdFindForm() {
        this.loginIdFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm(null,true);
        });
        this.multiSelectLoginIdFindForm = true;
    }

    loginIdFindFormGridClickOK(data: LoginIdFindFormEvent) {
        if (data && data.length > 0) {
            if (this.multiSelectLoginIdFindForm) {
                this.saveProjectToNcrApprovalRel(data);
            } else {
                this.LocationGridkey.loginid = data[0].loginId;
                this.LocationGridkey.firstname = data[0].firstName;
                this.LocationGridkey.lastname = data[0].lastName;
                this.LocationGridkey.whoModified = this.userData.loginId;
                this.LocationGridkey.dateRevised = this.getCurrentDate();
                this.LocationGridkey.businessUnit = data[0].businessUnit;
                this.LocationGridkey.origBusinessUnit = data[0].businessUnit;
                this.relationDataEdited = true;
            }
        }
    }
    //Find Form End

    saveProjectToNcrApprovalRel(data) {
        this.newRec = this.selectedRelationIndex;

        let params : any = {
            "ncProjectToLoginRel": [],
            "ncProject":           null
        };

        let exists = false;

        for (var i = 0; i < data.length; i++) {
            if (data[i].loginId ? data[i].loginId : data[i].loginid) {
                exists = false;
                let loginId = data[i].loginId ? data[i].loginId : data[i].loginid;
                for (var j = 0; j < this.projectToNcrApprovalRelationGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectLoginIdFindForm && this.gridDataCopyBeforeInserting[j].loginid && (this.gridDataCopyBeforeInserting[j].loginid == loginId)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectLoginIdFindForm && this.projectToNcrApprovalRelationGridData[j].loginid == loginId) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    let ProjectNcrApprovalRel = {
                        "ncProLogPk":       data[i].ncProLogPk ? data[i].ncProLogPk : 0,
                        "ncProject":        this.domain.currentSelectedRecord.project,
                        "loginid":          loginId,
                        "whoModified":      this.userData.loginId,
                        "dateModified":     this.getCurrentDate(),
                        "businessUnit":     this.userData.businessUnit,
                        "origBusinessUnit": this.userData.businessUnit,
                    };
                    params.ncProjectToLoginRel.push(ProjectNcrApprovalRel);
                    params.oldRecordKey = this.oldRecord.ncProLogPk ? this.oldRecord.ncProLogPk : 0;
                } else {
                    let warningMessage = this.getVariMessage("DUPLICATE_PROJECT_TO_LOGIN_ID_REL_EXIST");
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK)
                        .then(() => {
                            this.dataGrid.setFocusOnAParticularCellOfGrid(this.selectedRelationIndex, "loginid");
                        });
                    if (data[i].ncProLogPk != 0) {
                        this.multiSelectLoginIdFindForm = false;
                    }
                    break;
                }
                params.ncProject = this.domain.currentSelectedRecord.project;
            } else {
                exists = true;
                let warningMessage = this.getVariMessage("ENTER_VALID_LOGIN_ID");
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK)
                    .then(() => {
                        this.dataGrid.setFocusOnAParticularCellOfGrid(this.selectedRelationIndex, "loginid");
                    });
            }
        }
        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit;
            params.queryLbu = this.domain.queryData.usingChildren;
            this.projectToNcrApprovalRelationResultService.saveProjectToNcrApprovalCode(params).subscribe(result => {
                if (result.message) {
                    if (result.message == "ENTER_VALID_LOGIN_ID") {
                        let warningMessage = this.getVariMessage("ENTER_VALID_LOGIN_ID");
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK)
                            .then(() => {
                                this.dataGrid.setFocusOnAParticularCellOfGrid(this.selectedRelationIndex, "loginid");
                            });
                    } else {
                        let warningMessage = this.getVariMessage(result.message);
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK)
                            .then(() => {
                                this.dataGrid.setFocusOnAParticularCellOfGrid(this.selectedRelationIndex, "loginid");
                            });
                    }
                } else {
                    if (this.multiSelectLoginIdFindForm) {
                        this.multiSelectLoginIdFindForm = false;
                    }
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.projectToNcrApprovalRelationGridData = result.projectNcrApprovalData;
                    this.dataGrid.getGridInstance().refresh();
                }
            });
        }
    }

    getCurrentDate() {
        let currentDate : any = new Date();
        currentDate = dateToFrmtDate(currentDate);
        return currentDate;
    }

    onLoginidValueChanged(e: ValueChangedEvent, options) {
		options.data.loginid = lodash.toLower(e.value);
        this.relationDataEdited = true;
	}

    getProjectData(projectData) {
        let params : ProjectListRequestDTO = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? projectData.businessUnit : this.userData.businessUnit,
            "project":      projectData.project,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.projectToNcrApprovalRelationResultService.getProjectNcrApprovalData(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('projectNcrApprovalData: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.projectNcrApprovalData) {
                        this.domain.projectNcrApprovalData = data.projectNcrApprovalData;
                    } else {
                        this.domain.projectNcrApprovalData = [];
                    }

                    this.projectCodeChanged();
                }
            });
    }
}
