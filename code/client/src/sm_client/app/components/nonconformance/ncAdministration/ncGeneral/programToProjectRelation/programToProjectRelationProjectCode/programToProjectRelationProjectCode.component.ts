// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ProgramToProjectRelationProjectCodeService } from './programToProjectRelationProjectCode.service';
import { ProgramToProjectRelationDomain } from '../programToProjectRelation.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';

import BaseComponentController from '../../../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import * as lodash from 'lodash';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { ProgramProjectRelDTO } from 'src/sm_client/app/common/dataservice/dto/programProjectRelDTO.model';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { ProgramListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/programListRequestDTO.model';
import { ProgramProjectRelDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/programProjectRelDeleteRequestDTO.model';
import { ProgramProjectRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/programProjectRelSaveRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'program-to-project-relation-form-view',
    templateUrl: './programToProjectRelationProjectCode.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ],
    
})
export class ProgramToProjectRelationProjectCode extends BaseComponentController implements OnInit, OnDestroy {
    programToProjectRelationProjectCodeService: ProgramToProjectRelationProjectCodeService;
    angularDataService: AngularDataService;
    domain: ProgramToProjectRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newProgramToProjectRelationRecord: ProgramProjectRelDTO;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(ProjectFindFormComponent) projectFindFormComponent : ProjectFindFormComponent;
    programToProjectRelationGridData: ProgramProjectRelDTO[];
    gridDataCopyBeforeInserting: ProgramProjectRelDTO[];
    oldRecord: ProgramProjectRelDTO;
    programToProjectRelationProjectCodeGridContainer: string;
    relationDataEdited: boolean;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    multiSelectLocationFindForm: boolean;
    newRec: number;
    selectedRelationIndex: number;
    selectedRelation: ProgramProjectRelDTO;
    selectedRelationCopy: ProgramProjectRelDTO;
    LocationGridkey: any;
    multiSelectProgramFindForm: boolean;
    programToProjectRelationProjectCodeGridConfig: TipGridConfig<ProgramListRequestDTO>;
    programToProjectRelationProjectCodeGridHelper: GridHelper;
    programToProjectRelationProjectCodeGridGenericName: string;

    constructor(programToProjectRelationProjectCodeService: ProgramToProjectRelationProjectCodeService, angularDataService: AngularDataService,
        programToProjectRelationDomain: ProgramToProjectRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("programToProjectRelationProjectCode", angularDataService, navigationService, programToProjectRelationDomain, tipSharedService);

        this.programToProjectRelationProjectCodeService = programToProjectRelationProjectCodeService;
        this.domain = programToProjectRelationDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.programToProjectRelationProjectCodeGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PROGRAM_TO_PROJECT_RELATION_PROJECT_CODE_GRID_CONTAINER;
        this.programToProjectRelationProjectCodeGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PROGRAM_TO_PROJECT_RELATION_GRID_PROJECT_CODE_GENERIC_NAME;
    }

    ngOnInit(): void {
        super.onInit();
        this.programToProjectRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};

        if (this.domain.programProjectData && this.domain.programProjectData.length > 0) {
            this.programToProjectRelationGridData = this.domain.programProjectData;
        } else if (this.domain.currentSelectedRecord) {
            this.loadProgramToProjectData();
        }

        this.relationDataEdited = false;
        this.domain.recordEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectLocationFindForm = false;
        this.newRec = 0;
    }

    ngAfterViewInit() {
        this.programToProjectRelationProjectCodeGridConfig = this.getListGridConfigs();
        this.programToProjectRelationProjectCodeGridHelper = new GridHelper(this.angularDataService, this.programToProjectRelationProjectCodeGridContainer, 
                this.programToProjectRelationProjectCodeGridGenericName, this.dataGrid.getGridInstance());
        this.loadProgramToProjectData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    cleanup(eventType, transitionInfo?) {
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

    recordChanged(record: any) {
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
        this.domain.currentSelectedRecord = record;
        this.loadProgramToProjectData();
    }

    loadProgramToProjectData() {
        let params : ProgramListRequestDTO = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            "programCode":  this.domain.currentSelectedRecord.programCode,
            "queryLbu":     this.domain.usingChildren
        };
        this.programToProjectRelationProjectCodeService.getProgramProjectData(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('programProjectData: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.programProjectData) {
                        this.domain.programProjectData = data.programProjectData;
                    } else {
                        this.domain.programProjectData = [];
                    }
                    this.programToProjectRelationGridData = this.domain.programProjectData;
                    this.dataGrid.getGridInstance().refresh();
                }
            });
    }

    addProjectCodeRelation() {
        this.relationDataEdited = true;
        this.domain.recordEdited = true;
        this.relationNewRecord = true;
        let params = {
            "origBusinessUnit":     this.userData.businessUnit,
            "businessUnit":         this.userData.businessUnit,
            "gprogramProjectRelPk": 0
        };
        this.programToProjectRelationGridData.push(params);
        this.selectedRelationIndex = this.programToProjectRelationGridData.length - 1;
        this.selectedRelation = this.programToProjectRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
    }

    deleteProjectCodeRelation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, MESSAGE_DIALOG_BOX.YESNO)
        .then(res => {
            if (res == MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params : ProgramProjectRelDeleteRequestDTO  = {
            "gprogramProjectRelPk": this.selectedRelation.gprogramProjectRelPk,
            "programCode":          this.domain.currentSelectedRecord.programCode,
            "businessUnit":         this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            "queryLbu":             this.domain.usingChildren,
        };
        this.programToProjectRelationProjectCodeService.deleteProgramToProjectCode(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.programToProjectRelationGridData = data.programProjectData;
                this.dataGrid.getGridInstance().refresh();
                this.updateSelectedRelation();
            }
        });
    }

    updateSelectedRelation() {
        if (this.programToProjectRelationGridData.length > 0) {
            if (this.selectedRelationIndex == 0) {
                this.selectedRelation = this.programToProjectRelationGridData[this.selectedRelationIndex];
            } else {
                this.selectedRelationIndex--;
                this.newRec = this.selectedRelationIndex;
                this.selectedRelation = this.programToProjectRelationGridData[this.selectedRelationIndex];
            }
            let dataGrid = this.dataGrid.getGridInstance();
            dataGrid.selectRows([this.selectedRelation], false);
        }
    }

    saveProjectDataRelation() {
        let data = [];
        let param : any = {
            "gprogramProjectRelPk": this.selectedRelation.gprogramProjectRelPk,
            "project":              this.selectedRelation.project ? this.selectedRelation.project.toUpperCase() : null,
            "businessUnit":         this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectLocationFindForm) {
            this.saveProgramToProjectRel(data);
        }
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.programToProjectRelationGridData.splice(this.selectedRelationIndex, 1);
            this.updateSelectedRelation();
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.programToProjectRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.relationDataEdited = false;
        this.domain.recordEdited = false;
        this.relationNewRecord = false;
    }

    disableDelete() {
        return (!this.domain.currentSelectedRecord || this.relationDataEdited == true  || this.domain.isViewOnly() || this.disableDeleteButton);
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.programToProjectRelationProjectCodeGridContainer);
        gridConfig.columns = this.programToProjectRelationProjectCodeService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (!this.programToProjectRelationGridData || this.programToProjectRelationGridData.length == 0) {
                this.selectedRelation = null;
            } else if (keys.length == 0 && !this.newRec) {
                e.component.selectRowsByIndexes([0]);
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.programToProjectRelationGridData[this.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([this.newRec]);
            }
            if ((this.selectedRelation && this.selectedRelation.businessUnit != this.userData.businessUnit) || this.domain.isViewOnly() || !this.selectedRelation) {
                this.disableDeleteButton = true;
                e.component.columnOption("project", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("project", "allowEditing", true);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (this.relationDataEdited == false) {
                this.selectedRelationIndex = this.programToProjectRelationGridData.indexOf(e.selectedRowsData[0]);
                this.selectedRelation = this.programToProjectRelationGridData[this.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([this.selectedRelationIndex]);
            }
            if ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
            } else {
                this.disableDeleteButton = false;
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if (this.relationDataEdited == false) {
                this.selectedRelation = e.data;
            }
            if ((e.data && e.data.businessUnit != this.userData.businessUnit) || this.domain.isViewOnly()) {
                this.disableDeleteButton = true;
                e.component.columnOption("project", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("project", "allowEditing", true);
            }
            if (this.relationDataEdited == false) {
                this.newRec = this.programToProjectRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([this.newRec]);
            } 
           
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            var index = this.programToProjectRelationGridData.indexOf(e.data);
            if (this.relationDataEdited == true && index != this.selectedRelationIndex) {
                e.cancel = true;
            }
            this.oldRecord.gprogramProjectRelPk = e.data.gprogramProjectRelPk;
            this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.programToProjectRelationGridData);
            this.selectedRelationCopy = lodash.cloneDeep(this.selectedRelation);
        };

        return gridConfig;
    }

    //Find Form Start
    openGridProjectFindForm(index) {
        let datagrid = this.dataGrid.getGridInstance();
        this.LocationGridkey = datagrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.programToProjectRelationGridData);
        this.oldRecord = this.LocationGridkey;

        this.multiSelectLocationFindForm = false;
        this.projectFindFormComponent.showFindForm(null, this.multiSelectLocationFindForm);
    }

    openProjectFindForm() {
        this.multiSelectLocationFindForm = true;
        this.projectFindFormComponent.showFindForm(null, this.multiSelectLocationFindForm);
    }

    projectFindFormGridClickOK(data: ProjectFindFormEvent) {
        if (this.multiSelectLocationFindForm) {
            this.saveProgramToProjectRel(data);
        } else {
            this.LocationGridkey.project = data[0].project;
            this.LocationGridkey.priority = data[0].priorityRating;
            this.LocationGridkey.projectDesc = data[0].projectDesc;
            this.LocationGridkey.whoModified = this.userData.loginId;
            this.LocationGridkey.dateModified = null;
            this.LocationGridkey.businessUnit = this.userData.businessUnit;
            this.LocationGridkey.origBusinessUnit = data[0].businessUnit;
            this.relationDataEdited = true;
            this.domain.recordEdited = true;
        }
    }
    //Find Form End

    saveProgramToProjectRel(data) {
        this.newRec = this.selectedRelationIndex;

        let params : ProgramProjectRelSaveRequestDTO = {
            "gProgramProjectRel": [],
            "programCode":        null
        };

        let exists = this.checkDuplicateFactoryCodeExists(data,params);

        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            params.queryLbu = this.domain.usingChildren;
            this.programToProjectRelationProjectCodeService.saveProgramToProjectCode(params).subscribe(result => {
                if (result.message) {
                    if (result.message == "ENTER_VALID_PROJECT_CODE") {
                        this.warningMessage = this.vari[0].ENTER_VALID_PROJECT_CODE;
                        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gprogramProjectRelPk != 0) {
                            this.loadProgramToProjectData();
                            this.clearFlags();
                        }
                    } else {
                        this.warningMessage = result.message;
                        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.clearFlags();
                    this.programToProjectRelationGridData = result.programProjectData;
                    this.dataGrid.getGridInstance().refresh();
                }
            });
        }
    }
    checkDuplicateFactoryCodeExists(data: any, params: ProgramProjectRelSaveRequestDTO) {
        let exists : boolean = false;
        for (var i = 0; i < data.length; i++) {
            if (data[i].project) {
                exists = false;
                for (var j = 0; j < this.programToProjectRelationGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectLocationFindForm && this.gridDataCopyBeforeInserting[j].project && (this.gridDataCopyBeforeInserting[j].project == data[i].project)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectLocationFindForm && this.programToProjectRelationGridData[j].project == data[i].project) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    var ContractLocationRel = {
                        "gprogramProjectRelPk": data[i].gprogramProjectRelPk ? data[i].gprogramProjectRelPk : 0,
                        "programCode":          this.domain.currentSelectedRecord.programCode,
                        "project":              data[i].project,
                        "whoModified":          this.userData.loginId,
                        "dateModified":         null,
                        "businessUnit":         this.userData.businessUnit,
                        "origBusinessUnit":     data[i].businessUnit,
                    };
                    params.gProgramProjectRel.push(ContractLocationRel);
                    params.oldRecordKey = this.oldRecord.gprogramProjectRelPk ? this.oldRecord.gprogramProjectRelPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_PROGRAM_TO_PROJECT_REL_EXIST;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    this.multiSelectLocationFindForm = false;
                    break
                }
                params.programCode = this.domain.currentSelectedRecord.programCode;
            } else {
                exists = true;
                this.warningMessage = this.vari[0].ENTER_VALID_PROJECT_CODE;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        }
        return exists;
    }

    clearFlags() {
        this.relationDataEdited = false;
        this.domain.recordEdited = false;
        this.relationNewRecord = false;
        this.multiSelectLocationFindForm = false;
    }

    onProjectCodeValueChanged(e: ValueChangedEvent) {
		this.selectedRelation.project = lodash.toUpper(e.value);
        this.domain.recordEdited = true;
        this.relationDataEdited = true;
	}
}
