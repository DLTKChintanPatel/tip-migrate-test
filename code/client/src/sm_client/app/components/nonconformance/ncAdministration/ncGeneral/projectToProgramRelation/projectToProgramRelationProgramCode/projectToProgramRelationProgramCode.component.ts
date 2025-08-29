// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ProjectToProgramRelationProgramCodeService } from './projectToProgramRelationProgramCode.service';
import { ProjectToProgramRelationDomain } from '../projectToProgramRelation.domain';
// TODO: Fix hlog import - import $log from "hlog";
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import {GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX} from "src/sm_client/app/components/common/enums-angular";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import * as lodash from 'lodash';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { ProgramFindFormComponent, ProgramFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { GProgramCode } from 'src/sm_client/app/common/dataservice/domain/gProgramCode.model';
import { ProjectToProgramRelationCommonController } from '../projectToProgramRelationCommon.controller';
import { ProjectToProgramRelationService } from '../projectToProgramRelation.service';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { ProjectProgramRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/projectProgramRelSaveRequestDTO.model';
import { ProjectProgramRelDTO } from 'src/sm_client/app/common/dataservice/dto/projectProgramRelDTO.model';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { ProgramCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/programCodeListRequestDTO.model';
import { ProjectProgramRelDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/projectProgramRelDeleteRequestDTO.model';

interface ProgramCodeToSave extends GProgramCode {
    gprojectProgramRelPk?: number
};

@Component({
    selector: 'project-to-program-relation-program-code',
    templateUrl: './projectToProgramRelationProgramCode.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        
        FormsModule,
        ProgramFindFormComponent
    ]   
})
export class ProjectToProgramRelationProgramCode extends ProjectToProgramRelationCommonController implements OnInit, OnDestroy {
    projectToProgramRelationProgramCodeService: ProjectToProgramRelationProgramCodeService;
    angularDataService: AngularDataService;
    domain: ProjectToProgramRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    relationDataEdited: boolean = false;
    relationNewRecord: boolean = false;
    programGridkey: ProjectProgramRelDTO = null;
    selectedRelation: ProjectProgramRelDTO = null;
    multiSelectProgramFindForm: boolean = false;
    oldRecord: ProjectProgramRelDTO = {};
    programCodeList: (GProgramCode) [];
    originalProjectToProgramRelationGridData: (ProjectProgramRelDTO) [] = [];
    projectToProgramRelationGridData: (ProjectProgramRelDTO) [] = [];
    selectedRelationCopy: ProjectProgramRelDTO;
    selectedRelationIndex: number;
    disableDeleteButton: boolean = false;
    projectToProgramRelGridHelper: GridHelper;
    projectToProgramRelGridContainer: string;
    projectToProgramRelGridConfig: TipGridConfig<ProjectProgramRelDTO>;
    projectToProgramRelGridGenericName: string;

    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(ProgramFindFormComponent) programFindFormComponent: ProgramFindFormComponent;

    constructor(projectToProgramRelationProgramCodeService: ProjectToProgramRelationProgramCodeService, angularDataService: AngularDataService,
        projectToProgramRelationDomain: ProjectToProgramRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, projectToProgramRelationService: ProjectToProgramRelationService) {
        super("projectToProgramRelationProgramCode", projectToProgramRelationService, angularDataService, messageDialogBoxService, navigationService, projectToProgramRelationDomain, tipSharedService);

        this.projectToProgramRelationProgramCodeService = projectToProgramRelationProgramCodeService;
        this.domain = projectToProgramRelationDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.projectToProgramRelGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PROJECT_TO_PROGRAM_CODE_RELATION_GRID_CONTAINER;
        this.projectToProgramRelGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PROJECT_TO_PROGRAM_CODE_RELATION_GRID_GENERIC_NAME;        
        
    }

    ngOnInit(): void {
        super.onInit();
        this.getProgramCodeList();
        this.subscribeToEventQueueService(this.domain, "PROJECT_CHANGED", () => {
            this.refreshProjectToProgramRelGrid();
        });
    }

    ngAfterViewInit() {
        this.projectToProgramRelGridHelper = new GridHelper(this.angularDataService, this.projectToProgramRelGridContainer, 
                this.projectToProgramRelGridGenericName, this.dataGrid.getGridInstance());
        this.loadGridConfigAndData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getProgramCodeList() {
        let params: ProgramCodeListRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.projectToProgramRelationProgramCodeService.getProgramCodeList(params)
        .subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.programCodeList = lodash.get(data, 'programCodes', []);
                }
            });
    }

    loadGridConfigAndData() {
        this.projectToProgramRelGridConfig = this.getListGridConfigs();
        this.loadProjectToProgramData();
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.projectToProgramRelGridContainer);
        gridConfig.columns = this.projectToProgramRelationProgramCodeService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.domain.isViewOnly(),
        };
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();
            let keys = e.component.getSelectedRowKeys();
            let lastSelectedRow = this.selectedRelation;
            if (!this.projectToProgramRelationGridData || this.projectToProgramRelationGridData.length == 0) {
                this.selectedRelation = null;
            } else if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes([0]);
                this.selectedRelation = dataGrid.getKeyByRowIndex(0);
            } else if (lastSelectedRow) {
                dataGrid.selectRows([this.selectedRelation], false);
            }
            if ((this.selectedRelation && this.selectedRelation.businessUnit != this.userData.businessUnit) 
                || this.domain.isViewOnly() || !this.selectedRelation) {
                this.disableDeleteButton = true;
                e.component.columnOption("programCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("programCode", "allowEditing", true);
            }
        };

        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.relationDataEdited == false) {
                    this.selectedRelation = e.data;
                }
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                if ((e.data && e.data.businessUnit != this.userData.businessUnit) || this.domain.isViewOnly()) {
                    this.disableDeleteButton = true;
                    e.component.columnOption("programCode", "allowEditing", false);
                } else {
                    this.disableDeleteButton = false;
                    e.component.columnOption("programCode", "allowEditing", true);
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            if (this.relationDataEdited == false) {
                this.selectedRelation = e.data;
            }
            if ((e.data && e.data.businessUnit != this.userData.businessUnit) || this.domain.isViewOnly()) {
                this.disableDeleteButton = true;
                e.component.columnOption("programCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("programCode", "allowEditing", true);
            }

            if (this.relationDataEdited == false) {
                this.selectedRelationCopy = lodash.cloneDeep(e.data);
            }
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            if (this.relationDataEdited == true && e.data != this.selectedRelation) {
                e.cancel = true;
            } else {
                this.selectedRelation = e.data;
                this.relationDataEdited = true;
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                this.oldRecord.gprojectProgramRelPk = e.data.gprojectProgramRelPk;
                this.originalProjectToProgramRelationGridData = lodash.cloneDeep(this.projectToProgramRelationGridData);
            }
        };
        return gridConfig;
    }

    refreshProjectToProgramRelGrid() {
        this.projectToProgramRelationGridData = this.domain.projectProgramData;
        if (this.projectToProgramRelationGridData && this.projectToProgramRelationGridData.length > 0) {
            this.selectedRelation = this.projectToProgramRelationGridData[0];
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        }
        this.relationDataEdited = false;
    }

    loadProjectToProgramData() {
        this.fetchProjectToProgramDataFromDb(this.domain.currentSelectedRecord).then(success => {
            if (success) {
                this.projectToProgramRelationGridData = this.domain.projectProgramData;
                this.selectedRelation = this.projectToProgramRelationGridData[0] ? this.projectToProgramRelationGridData[0] : {};
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    addProgramCodeRelation() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        this.multiSelectProgramFindForm = false;
        let params: ProjectProgramRelDTO = {
            "origBusinessUnit":      this.userData.businessUnit,
            "businessUnit":          this.userData.businessUnit,
            "gprojectProgramRelPk": 0
        };
        this.projectToProgramRelationGridData.push(params);
        this.selectedRelation = params;
        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        this.dataGrid.getGridInstance().refresh();
    }

    deleteProgramCodeRelation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                if (res == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRelation();
                }
            });
    }

    deleteRelation() {
        let params: ProjectProgramRelDeleteRequestDTO = {
            "gprojectProgramRelPk": this.selectedRelation.gprojectProgramRelPk,
            "project":              this.domain.currentSelectedRecord.project,
            "businessUnit":          this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            "queryLbu":              this.domain.userData.usingChildren,
        };
        this.projectToProgramRelationProgramCodeService.deleteProjectToProgramCode(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.projectToProgramRelationGridData = lodash.get(data, 'projectProgramData', []);
                this.domain.projectProgramData = lodash.get(data, 'projectProgramData', []);
                this.selectedRelation = this.projectToProgramRelationGridData[0] ? this.projectToProgramRelationGridData[0] : {};
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    saveProgramDataRelation() {
        let data: ProgramCodeToSave[] = [];
        let param: ProgramCodeToSave = {
            "gprojectProgramRelPk":  this.selectedRelation.gprojectProgramRelPk,
            "programCode":           this.selectedRelation.programCode ? this.selectedRelation.programCode.toUpperCase() : null,
            "businessUnit":          this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectProgramFindForm) {
            this.saveProjectToProgramRel(data);
        }
    }

    saveProjectToProgramRel(recordsToSave: ProgramCodeToSave[]) {
        let requestParams = this.prepareSaveRequestParams(recordsToSave);
        let params: ProjectProgramRelSaveRequestDTO = requestParams.params;
        let exists = requestParams.exists;

        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            params.queryLbu = this.domain.userData.usingChildren;
            this.projectToProgramRelationProgramCodeService.saveProjectToProgramCode(params).subscribe(data => {
                if (data.message) {
                    if (data.message == "ENTER_VALID_PROGRAM_CODE") {
                        this.messageDialogBoxService.show(this.vari[0].ENTER_VALID_Program_CODE, MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gprojectProgramRelPk != 0) {
                            this.loadProjectToProgramData();
                            this.clearFlags();
                        }
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.clearFlags();
                    this.projectToProgramRelationGridData = lodash.get(data, 'projectProgramData', []);
                    this.selectedRelation = this.projectToProgramRelationGridData[0] ? this.projectToProgramRelationGridData[0] : {};
                    this.dataGrid.getGridInstance().refresh();
                }
            });
        }
    }

    isNewProgramCodeAlreadyExists(newProgramCode: string) {
        let exists = false;
        for (let j = 0; j < this.projectToProgramRelationGridData.length; j++) {
            exists = this.multiSelectProgramFindForm ? this.projectToProgramRelationGridData[j].programCode == newProgramCode 
                : this.originalProjectToProgramRelationGridData[j].programCode == newProgramCode;
            if (exists) {
                break;
            }
        }
        return exists;
    }

    prepareSaveRequestParams(recordsToSave: ProgramCodeToSave[]) {
        let params: ProjectProgramRelSaveRequestDTO = {
            "gProjectProgramRel": [],
            "project": undefined,
            "oldRecordKey": undefined,
            "businessUnit": undefined,
            "queryLbu": false
        };

        let exists = false;
        for (let i = 0; i < recordsToSave.length; i++) {
            if (recordsToSave[i].programCode) {
                exists = this.isNewProgramCodeAlreadyExists(recordsToSave[i].programCode);
                if (!exists) {
                    let projectProgramRel = {
                        "gprojectProgramRelPk":  recordsToSave[i].gprojectProgramRelPk ? recordsToSave[i].gprojectProgramRelPk : 0,
                        "project":               this.domain.currentSelectedRecord.project,
                        "programCode":            recordsToSave[i].programCode,
                        "whoModified":            this.userData.loginId,
                        "dateModified":           this.getCurrentDate(),
                        "businessUnit":           this.userData.businessUnit,
                        "origBusinessUnit":       recordsToSave[i].businessUnit,
                    };
                    params.gProjectProgramRel.push(projectProgramRel);
                    params.oldRecordKey = this.oldRecord.gprojectProgramRelPk ? this.oldRecord.gprojectProgramRelPk : 0;
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_PROJECT_TO_PROGRAM_REL_EXIST"), MESSAGE_DIALOG_BOX.OK);
                    this.multiSelectProgramFindForm = false;
                    break;
                }
                params.project = lodash.get(this.domain, 'currentSelectedRecord.project');
            } else {
                this.messageDialogBoxService.show(this.vari[0].ENTER_VALID_PROGRAM_CODE, MESSAGE_DIALOG_BOX.OK);
                exists = true;
            }
        }
        return {
            "exists": exists,
            "params": params
        }
    }

    rowCancelChanges() {
        this.selectedRelationIndex = this.projectToProgramRelationGridData.indexOf(this.selectedRelation);
        if (this.relationNewRecord == true) {
            this.projectToProgramRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.projectToProgramRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.projectToProgramRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.selectedRelation = this.projectToProgramRelationGridData[this.selectedRelationIndex];
                }
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
            }
        } else {
            this.selectedRelation = lodash.cloneDeep(this.selectedRelationCopy);
            this.projectToProgramRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }
        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    openProgramFindForm() {
        let findFormParams = {
            moduleType: "NC"
        };
        this.multiSelectProgramFindForm = true;
        this.programFindFormComponent.showFindForm(findFormParams, true);
    }

    openGridProgramFindForm(index) {
        this.programGridkey = this.dataGrid.getGridInstance().getKeyByRowIndex(index);
        if (this.relationDataEdited && this.programGridkey != this.selectedRelation) {
            return;
        }
        this.originalProjectToProgramRelationGridData = lodash.cloneDeep(this.projectToProgramRelationGridData);
        this.oldRecord = this.programGridkey;
        let findFormParams = {
            "moduleType": "NC"
        };

        this.multiSelectProgramFindForm = false;
        this.programFindFormComponent.showFindForm(findFormParams, false);
    }

    findFormOkClicked(data: ProgramFindFormEvent) {
        if (this.multiSelectProgramFindForm) {
            this.saveProjectToProgramRel(data);
        } else {
            this.programGridkey.programCode = data[0].programCode;
            this.programGridkey.programDesc = data[0].programDesc;
            this.programGridkey.whoModified = this.userData.loginId;
            this.programGridkey.dateModified = this.getCurrentDate();
            this.programGridkey.businessUnit = this.userData.businessUnit;
            this.programGridkey.origBusinessUnit = data[0].businessUnit;
            this.relationDataEdited = true;
        }
    }

    onProgramCodeValueChanged(e: ValueChangedEvent) {
        let programCode = e.value ? e.value.toUpperCase() : '';
        this.prepareUpdatedGridRow(programCode);
	}

    onKeyDown(event) {
        if(event.key == "Enter" || event.key == "Tab") {
            let programCode = event.target.value ? lodash.toUpper(event.target.value) : '';
            this.prepareUpdatedGridRow(programCode);
        }
    }

    prepareUpdatedGridRow(programCode: string) {
        let programObj = this.programCodeList.find(item => {
            if (item.programCode === programCode) {
                return item;
            }
        });
        if (programObj) {
            this.selectedRelation.programCode = programObj.programCode;
            this.selectedRelation.programDesc = programObj.programDesc;
            this.selectedRelation.whoModified = this.userData.loginId;
            this.selectedRelation.dateModified = this.getCurrentDate();
            this.selectedRelation.origBusinessUnit = programObj.businessUnit;
        } else {
            this.selectedRelation.programDesc = '';
        }
        this.relationDataEdited = true;
    }

    clearFlags() {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.multiSelectProgramFindForm = false;
    }

    getCurrentDate() {
        return dateToFrmtDate(new Date());
    }

    isCreateRelationDisabled() {
        return (!this.domain.currentSelectedRecord) || this.relationDataEdited == true || this.domain.isViewOnly() ||
            !this.canEditRelationRecordBasedOnBu(this.domain.currentSelectedRecord.businessUnit);
    }

    isDeleteRelationDisabled() {
        return ((!this.domain.currentSelectedRecord) || this.relationDataEdited == true  || this.domain.isViewOnly() || this.disableDeleteButton);
    }

    isSaveRelationDisabled() {
        return this.relationDataEdited == false || this.domain.isViewOnly();
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.relationDataEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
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

}
