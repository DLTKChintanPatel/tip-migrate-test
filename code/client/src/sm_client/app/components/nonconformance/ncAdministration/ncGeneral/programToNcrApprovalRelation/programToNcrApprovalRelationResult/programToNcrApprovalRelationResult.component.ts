// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ProgramToNcrApprovalRelationResultService } from './programToNcrApprovalRelationResult.service';
import { ProgramToNcrApprovalRelationDomain } from '../programToNcrApprovalRelation.domain';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { ProgramToNcrApprovalRelationService } from '../programToNcrApprovalRelation.service';
import { ProgramListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/programListRequestDTO.model';
import { ProgramNcrApprovalRelDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/programNcrApprovalRelDeleteRequestDTO.model';
import * as lodash from 'lodash';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { ProgramNcrApprovalRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/programNcrApprovalRelSaveRequestDTO.model';
import { NcGeneralProgramDataDTO } from 'src/sm_client/app/common/dataservice/dto/ncGeneralProgramDataDTO.model';
import { ProgramLoginRelDTO } from 'src/sm_client/app/common/dataservice/dto/programLoginRelDTO.model';
import { NcProgramToLogin } from 'src/sm_client/app/common/dataservice/domain/ncProgramToLogin.model';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';
import { TipLoginIdFindFormModule } from 'src/sm_client/app/components/tipBasicComponents/tip-login-id-find-form/tip-login-id-find-form.module';

@Component({
    selector: 'program-to-ncr-approval-relation-form-view',
    templateUrl: './programToNcrApprovalRelationResult.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule,
        TipLoginIdFindFormModule
    ],
    
})
export class ProgramToNcrApprovalRelationResult extends BaseComponentController implements OnInit, OnDestroy {
    programToNcrApprovalRelationResultService: ProgramToNcrApprovalRelationResultService;
    angularDataService: AngularDataService;
    domain: ProgramToNcrApprovalRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    record: NcGeneralProgramDataDTO;
    vari: any[];
    readOnly: boolean;
    programToNcrApprovalRelationGridData: ProgramLoginRelDTO[];
    selectedRelationIndex: number;
    selectedRelation: ProgramLoginRelDTO;
    relationDataEdited: boolean;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    multiSelectloginidFindForm: boolean;
    newRec: number;
    gridDataCopyBeforeInserting: ProgramLoginRelDTO[]
    oldRecord: ProgramLoginRelDTO;
    selectedRelationCopy: ProgramLoginRelDTO;
    LocationGridkey: any;
    gridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    loginIdFindFormComponent = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindFormComponent.componentSetter(element);
    }
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<ProgramLoginRelDTO>;
    constructor(programToNcrApprovalRelationResultService: ProgramToNcrApprovalRelationResultService,
            programToNcrApprovalRelationDomain: ProgramToNcrApprovalRelationDomain, tipSharedService: TipSharedService,
            public programToNcrApprovalRelationService : ProgramToNcrApprovalRelationService) {
        super("programToNcrApprovalRelationResult", tipSharedService.angularDataService, tipSharedService.navigationService, programToNcrApprovalRelationDomain, tipSharedService);

        this.programToNcrApprovalRelationResultService = programToNcrApprovalRelationResultService;
        this.domain = programToNcrApprovalRelationDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.PROGRAM_TO_NCR_APPROVAL_RELATION_RESULT_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PROGRAM_TO_NCR_APPROVAL_RELATION_RESULT_GRID_GENERIC_NAME;

        if ( this.domain.currentSelectedRecord ) {
            this.loadProgramToNcrApprovalData();
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectloginidFindForm = false;
        this.newRec = 0;
        this.programToNcrApprovalRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
    }

    ngAfterViewInit() : void {
        this.gridConfig = this.getListGridConfigs();
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, 
                this.gridGenericName, this.dataGrid.getGridInstance());
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    programCodeChanged() : void {
        let self = this;
        if (self.domain.programCodeNcrApprovalData && self.domain.programCodeNcrApprovalData.length > 0) {
            self.programToNcrApprovalRelationGridData = self.domain.programCodeNcrApprovalData;
            self.selectedRelationIndex = 0;
            self.selectedRelation = self.programToNcrApprovalRelationGridData[self.selectedRelationIndex];
            let dataGrid = this.dataGrid.getGridInstance();
            dataGrid.selectRows([self.selectedRelation], false);
        } else {
            self.programToNcrApprovalRelationGridData = [];
            self.selectedRelation = null;
        }
        self.relationDataEdited = false;
    }

    loadProgramToNcrApprovalData() : void {
        let params : ProgramListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "programCode":  this.domain.currentSelectedRecord.programCode,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.programToNcrApprovalRelationService.getProgramNcrApprovalData(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('programNcrApprovalData: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.programNcrApprovalData) {
                        this.domain.programCodeNcrApprovalData = data.programNcrApprovalData;
                    } else {
                        this.domain.programCodeNcrApprovalData = [];
                    }
                    this.programToNcrApprovalRelationGridData = this.domain.programCodeNcrApprovalData;
                    this.dataGrid.getGridInstance().refresh();
                }
            });
    }

    addLoginIdlRelation() : void {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params : ProgramLoginRelDTO = {
            "origBusinessUnit":   this.userData.businessUnit,
            "businessUnit":       this.userData.businessUnit,
            "ncProgramToLoginPk": 0
        };
        this.programToNcrApprovalRelationGridData.push(params);
        this.selectedRelationIndex = this.programToNcrApprovalRelationGridData.length - 1;
        this.selectedRelation = this.programToNcrApprovalRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid =  this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
    }

    deleteLoginIdRelation() : void {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO)
        .then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.modelClickYes();
            }
        });
    }

    modelClickYes() : void {
        this.deleteRelation();
    }

    deleteRelation() : void {
        let params : ProgramNcrApprovalRelDeleteRequestDTO = {
            "ncProgramToLoginPk": this.selectedRelation.ncProgramToLoginPk,
            "programCode":        this.domain.currentSelectedRecord.programCode,
            "queryLbu":           this.domain.queryData.usingChildren,
            "businessUnit":       this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,

        };
        this.programToNcrApprovalRelationResultService.deleteProgramToNcrApprovalCode(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.programToNcrApprovalRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.programToNcrApprovalRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.programToNcrApprovalRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.programToNcrApprovalRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = this.dataGrid.getGridInstance();
                    dataGrid.selectRows([this.selectedRelation], false);
                }
                this.programToNcrApprovalRelationGridData = data.programNcrApprovalData;
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    saveLoginIdRelation() : void {
        let data : any[] = [];
        let param : any = {
            "ncProgramToLoginPk": this.selectedRelation.ncProgramToLoginPk,
            "loginId":            this.selectedRelation.loginid ? this.selectedRelation.loginid : null,
            "businessUnit":       this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectloginidFindForm) {
            this.saveProgramToNcrApprovalRel(data);
        }
    }

    rowCancelChanges() : void {
        if (this.relationNewRecord == true) {
            this.programToNcrApprovalRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.programToNcrApprovalRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.programToNcrApprovalRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.programToNcrApprovalRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = this.dataGrid.getGridInstance();
                dataGrid.selectRows([this.selectedRelation], false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.programToNcrApprovalRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer); //Load default config from Grid Component
        gridConfig.columns = self.programToNcrApprovalRelationResultService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (self.programToNcrApprovalRelationGridData && self.programToNcrApprovalRelationGridData.length > 0) {
                if (keys.length == 0 && !self.newRec) {
                    e.component.selectRowsByIndexes([0]);
                    self.selectedRelationIndex = 0;
                    self.selectedRelation = self.programToNcrApprovalRelationGridData[self.selectedRelationIndex];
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
                self.selectedRelationIndex = self.programToNcrApprovalRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.programToNcrApprovalRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.selectedRelationIndex]);
            }
            if ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
                e.component.columnOption("loginid", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("loginid", "allowEditing", true);
            }
        };

        gridConfig.onCellClick = (e) => {
            if (e.data && e.data.businessUnit != self.userData.businessUnit || self.domain.screenIsViewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("loginid", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("loginid", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.programToNcrApprovalRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([self.newRec]);
             } 
        
            if (!self.relationDataEdited) {
                self.selectedRelationCopy = lodash.cloneDeep(self.selectedRelation);
            }
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            var index = self.programToNcrApprovalRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.ncProgramToLoginPk = e.data.ncProgramToLoginPk;
            self.gridDataCopyBeforeInserting = lodash.cloneDeep(self.programToNcrApprovalRelationGridData);
        };

        return gridConfig;
    }

    //Find Form Start
    openGridloginIdFindForm(index) {
        let datagrid = this.dataGrid.getGridInstance();
        this.LocationGridkey = datagrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.programToNcrApprovalRelationGridData);
        this.oldRecord = this.LocationGridkey;
        this.multiSelectloginidFindForm = false;
        this.loginIdFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm(null,false);
        });
    }

    openLoginIdFindForm() {
        this.multiSelectloginidFindForm = true;
        this.loginIdFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm(null,true);
        });
    }

    loginIdFindFormGridClickOK(data: LoginIdFindFormEvent) {
        if (data && data.length > 0) {
            if (this.multiSelectloginidFindForm) {
                this.saveProgramToNcrApprovalRel(data);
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

    saveProgramToNcrApprovalRel(data: any) {
        this.newRec = this.selectedRelationIndex;

        let params : ProgramNcrApprovalRelSaveRequestDTO = {
            "ncProgramToLoginRel": [],
            "programCode":         null
        };

        let exists = false;

        for (var i = 0; i < data.length; i++) {
            if (data[i].loginId ? data[i].loginId : data[i].loginId) {
                exists = false;
                let loginid = data[i].loginId ? data[i].loginId : data[i].loginId;
                for (var j = 0; j < this.programToNcrApprovalRelationGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectloginidFindForm && this.gridDataCopyBeforeInserting[j].loginid && (this.gridDataCopyBeforeInserting[j].loginid == loginid)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectloginidFindForm && this.programToNcrApprovalRelationGridData[j].loginid == loginid) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    var ProgramNcrApprovalRel = {
                        "ncProgramToLoginPk": data[i].ncProgramToLoginPk ? data[i].ncProgramToLoginPk : 0,
                        "programCode":        this.domain.currentSelectedRecord.programCode,
                        "loginid":            loginid,
                        "whoModified":        this.userData.loginId,
                        "dateModified":       this.getCurrentDate(),
                        "businessUnit":       this.userData.businessUnit,
                        "origBusinessUnit":   this.userData.businessUnit,
                    };
                    params.ncProgramToLoginRel.push(ProgramNcrApprovalRel);
                    params.oldRecordKey = this.oldRecord.ncProgramToLoginPk ? this.oldRecord.ncProgramToLoginPk : 0;
                } else {
                    let warningMessage = this.getVariMessage("DUPLICATE_PROGRAM_CODE_TO_LOGIN_ID_REL_EXIST");
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(() => {
                            this.dataGrid.setFocusOnAParticularCellOfGrid(this.selectedRelationIndex,"loginid");
                        });
                    if (data[i].ncProgramToLoginPk != 0) {
                        this.multiSelectloginidFindForm = false;
                    }
                    break;
                }
                params.programCode = this.domain.currentSelectedRecord.programCode;
            } else {
                exists = true;
                let warningMessage = this.getVariMessage("ENTER_VALID_LOGIN_ID");
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                    .then(() => {
                        this.dataGrid.setFocusOnAParticularCellOfGrid(this.selectedRelationIndex, "loginid");
                    });
            }
        }
        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit;
            params.queryLbu = this.domain.queryData.usingChildren;
            this.programToNcrApprovalRelationResultService.saveProgramToNcrApprovalCode(params).subscribe(result => {
                if (result.message) {
                    if (result.message == "ENTER_VALID_LOGIN_ID") {
                        let warningMessage = this.getVariMessage("ENTER_VALID_LOGIN_ID");
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(() => {
                                this.dataGrid.setFocusOnAParticularCellOfGrid(this.selectedRelationIndex, "loginid");
                            });
                    } else {
                        let warningMessage = this.getVariMessage(result.message);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(() => {
                                this.dataGrid.setFocusOnAParticularCellOfGrid(this.selectedRelationIndex, "loginid");
                            });
                    }
                } else {
                    if (this.multiSelectloginidFindForm) {
                        this.multiSelectloginidFindForm = false;
                    }
                    this.programToNcrApprovalRelationGridData = result.programNcrApprovalData;
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.dataGrid.getGridInstance().refresh();
                }
            });
        }
    }

    onLoginidValueChanged(e: ValueChangedEvent, options) {
		options.data.loginid = lodash.toLower(e.value);
        this.relationDataEdited = true;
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

    recordChanged(record: NcGeneralProgramDataDTO) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
        this.getProgramData(record);
    }

    getCurrentDate() {
        let currentDate : any = new Date();
        currentDate = dateToFrmtDate(currentDate);
        return currentDate;
    }

    getProgramData(programData) {
        let params : ProgramListRequestDTO = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? programData.businessUnit : this.userData.businessUnit,
            "programCode":  programData.programCode,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.programToNcrApprovalRelationService.getProgramNcrApprovalData(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('programNcrApprovalData: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.programNcrApprovalData) {
                        this.domain.programCodeNcrApprovalData = data.programNcrApprovalData;
                    } else {
                        this.domain.programCodeNcrApprovalData = [];
                    }
                    this.programCodeChanged();
                }
            });
    }
}
