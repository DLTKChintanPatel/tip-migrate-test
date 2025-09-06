import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import * as lodash from 'lodash';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
// MIGRATION: UI-Router removed, using NavigationService
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ProgramToPlanApprovalRelationDomain } from '../programToPlanApprovalRelation.domain';
import { ProgramToPlanApprovalRelationFormViewService } from './programToPlanApprovalRelationFormView.service';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { GdProgramToLoginDTO } from 'src/sm_client/app/common/dataservice/dto/gdProgramToLoginDTO.model';
import { DeleteGdProgramToLoginRequestDTO } from 'src/sm_client/app/common/dataservice/dto/deleteGdProgramToLoginRequestDTO.model';
import { SaveUpdateGdProgramToLoginRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveUpdateGdProgramToLoginRequestDTO.model';
import { GdProgramToLogin } from 'src/sm_client/app/common/dataservice/domain/gdProgramToLogin.model';
import { GProgramCode } from 'src/sm_client/app/common/dataservice/domain/gProgramCode.model';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GdProgramToLoginListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gdProgramToLoginListRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';

@Component({
    selector: 'program-to-plan-approval-relation-form-view',
    templateUrl: './programToPlanApprovalRelationFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        GenericCodeMaintenanceQueryButtonRowComponent,
        LoginIdFindFormComponent
    ],})
export class ProgramToPlanApprovalRelationFormView extends BaseComponentController implements OnInit, OnDestroy {
    programToPlanApprovalRelationFormViewService: ProgramToPlanApprovalRelationFormViewService;
    domain: ProgramToPlanApprovalRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    multiSelectFormViewFindForm: boolean;
    relationDataEdited: boolean;
    programToPlanApprovalRelGridConfig: TipGridConfig<GdProgramToLoginDTO>;
    programToPlanApprovalRelGridHelper: GridHelper;
    selectedRelation: GdProgramToLoginDTO;
    selectedRelationCopy: GdProgramToLoginDTO;
    programToPlanApprovalRelationGridData: GdProgramToLoginDTO[];
    originalProgramToPlanApprovalRelationGridData: GdProgramToLoginDTO[];
    oldRecord: GdProgramToLoginDTO;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    selectedRelationIndex: number;
    formViewGridkey: GdProgramToLoginDTO;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    programToPlanApprovalRelGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    programToPlanApprovalRelGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;

    constructor(programToPlanApprovalRelationFormViewService: ProgramToPlanApprovalRelationFormViewService, angularDataService: AngularDataService,
        programToPlanApprovalRelationDomain: ProgramToPlanApprovalRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("programToPlanApprovalRelationFormView", angularDataService, navigationService, programToPlanApprovalRelationDomain, tipSharedService, router);

        this.programToPlanApprovalRelationFormViewService = programToPlanApprovalRelationFormViewService;
        this.domain = programToPlanApprovalRelationDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.multiSelectFormViewFindForm = false;
        this.relationDataEdited = false;
        this.programToPlanApprovalRelationGridData = [];
        this.originalProgramToPlanApprovalRelationGridData = [];
        this.oldRecord = {};
        
        this.programToPlanApprovalRelGridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_APPROVAL_GRID_CONTAINER;
        this.programToPlanApprovalRelGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_APPROVAL_GENERIC_NAME;        
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.selectedRelation = null;
        this.formViewGridkey = null;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.fetchProgramToPlanApprovalRelDataFromDb(this.domain.currentSelectedRecord)
            .then(() => {
                this.refreshProgramToPlanApprovalRelationGrid();
            });
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.programToPlanApprovalRelGridHelper = new GridHelper(this.angularDataService, this.programToPlanApprovalRelGridContainer, 
                this.programToPlanApprovalRelGridGenericName, this.dataGrid.getGridInstance());
        this.loadGridConfigAndData();
    }

    loadGridConfigAndData () {
        this.programToPlanApprovalRelGridConfig = this.getListGridConfigs();
        this.loadProgramToPlanApprovalRelationData();
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.programToPlanApprovalRelGridContainer);
        gridConfig.columns = this.programToPlanApprovalRelationFormViewService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.onContentReady = (e) => {
            var keys = e.component.getSelectedRowKeys();
            let lastSelectedRow = this.selectedRelation;
            if (!this.programToPlanApprovalRelationGridData || this.programToPlanApprovalRelationGridData.length == 0) {
                this.selectedRelation = null;
            } else if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes([0]);
                this.selectedRelation = e.component.getKeyByRowIndex(0);
            } else if (lastSelectedRow) {
                e.component.selectRows([this.selectedRelation], false);
            }
            if ((this.selectedRelation && this.selectedRelation.businessUnit != this.userData.businessUnit) || this.domain.viewOnly || !this.selectedRelation) {
                this.disableDeleteButton = true;
                e.component.columnOption("loginid", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("loginid", "allowEditing", true);
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!this.relationDataEdited) {
                    this.selectedRelation = e.data;
                }
                e.component.selectRows([this.selectedRelation], false);

                if ((this.selectedRelation.businessUnit != this.userData.businessUnit)) {
                    this.disableDeleteButton = true;
                } else {
                    this.disableDeleteButton = false;
                }
            }
        };
        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != this.userData.businessUnit) || this.domain.viewOnly) {
                this.disableDeleteButton = true;
                e.component.columnOption("loginid", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("loginid", "allowEditing", true);
            }
            if (!this.relationDataEdited) {
                this.selectedRelation = e.data;
                this.selectedRelationCopy = lodash.cloneDeep(e.data);
            }
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            if (this.relationDataEdited && e.data != this.selectedRelation) {
                e.cancel = true;
            } else {
                this.selectedRelation = e.data;
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                this.oldRecord.gdProgramToLoginPk = e.data.gdProgramToLoginPk;
                this.originalProgramToPlanApprovalRelationGridData = lodash.cloneDeep(this.programToPlanApprovalRelationGridData);
            }
        };
        return gridConfig;
    }

    addRelation() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params: GdProgramToLoginDTO = {
            "programCode":      this.domain.currentSelectedRecord.programCode,
            "loginid":          null,
            "businessUnit":     this.userData.businessUnit,
            "origBusinessUnit": this.userData.businessUnit
        };
        this.programToPlanApprovalRelationGridData.push(params);
        this.selectedRelation = params;
        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        this.dataGrid.getGridInstance().refresh();
    }

    deleteRelationConfirm() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                if (res == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRelation();
                }
            });
    }

    deleteRelation() {
        let params: DeleteGdProgramToLoginRequestDTO = {
            "gdProgramToLogin": this.selectedRelation,
            "businessUnit":     this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            "queryLbu":         this.domain.userData.usingChildren,
        };
        this.programToPlanApprovalRelationFormViewService.deleteGdProgramToLogin(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
            }
        });
    }

    removeFromRelationGrid() {
        if (this.programToPlanApprovalRelationGridData && this.programToPlanApprovalRelationGridData.length > 0) {
            let index = this.programToPlanApprovalRelationGridData.indexOf(this.selectedRelation);
            if (index != -1) {
                this.programToPlanApprovalRelationGridData.splice(index, 1);
                if (this.programToPlanApprovalRelationGridData.length > 0) {
                    this.selectedRelation = this.programToPlanApprovalRelationGridData[0];
                } else {
                    this.selectedRelation = {};
                }
            }
            this.domain.currentLoginIdData = lodash.cloneDeep(this.programToPlanApprovalRelationGridData);
            this.dataGrid.getGridInstance().refresh();
        }
    }

    focusGridLoginIdField() {
        let gridInstance = this.dataGrid.getGridInstance();
        let rowIndex = gridInstance.getRowIndexByKey(this.selectedRelation);
        let columnIndex = gridInstance.getVisibleColumns().findIndex(item => item.dataField == 'loginid');
        if (!isNaN(rowIndex) && rowIndex > -1 && columnIndex > -1) {
            gridInstance.getCellElement(rowIndex, columnIndex).click();
        }
    }

    saveRelation() {
        let data: GdProgramToLoginDTO[] = [];
        let param: GdProgramToLoginDTO = {
            "gdProgramToLoginPk":   this.selectedRelation.gdProgramToLoginPk ? this.selectedRelation.gdProgramToLoginPk : 0,
            "loginid":              this.selectedRelation.loginid,
            "businessUnit":         this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
        };
        data.push(param);
        this.saveProgramToPlanApprovalRelation(data);
    }

    isNewLoginIdAlreadyExists(newLoginid: string) {
        let exists = false;
        for (let j = 0; j < this.programToPlanApprovalRelationGridData.length; j++) {
            exists = this.multiSelectFormViewFindForm ? this.programToPlanApprovalRelationGridData[j]?.loginid == newLoginid 
                : this.originalProgramToPlanApprovalRelationGridData[j]?.loginid == newLoginid;
            if (exists) {
                break;
            }
        }
        return exists;
    }

    prepareSaveRequestParams(recordsToSave: GdProgramToLoginDTO[]) {
        let params: SaveUpdateGdProgramToLoginRequestDTO = {
            gdProgramToLoginList: [],
        };
        let exists = false;
        for (var i = 0; i < recordsToSave.length; i++) {
            if (recordsToSave[i].loginid) {
                exists = this.isNewLoginIdAlreadyExists(recordsToSave[i].loginid);
                if (!exists) {
                    let loginIdRelation: GdProgramToLogin = {
                        gdProgramToLoginPk:  recordsToSave[i].gdProgramToLoginPk ? recordsToSave[i].gdProgramToLoginPk : 0,
                        programCode:      this.domain.currentSelectedRecord.programCode,
                        loginid:         recordsToSave[i].loginid,
                        businessUnit:     this.userData.businessUnit,
                        origBusinessUnit: recordsToSave[i].businessUnit,
                    };
                    params.gdProgramToLoginList.push(loginIdRelation);
                } else {
                    let warningMessage = this.getVariMessage(this.vari[0].DUPLICATE_PROGRAM_TO_APPROVAL_RELATION);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    if (!this.relationNewRecord) {
                        this.multiSelectFormViewFindForm = false;
                    }
                    break;
                }
            } else {
                exists = true;
                let warningMessage = this.getVariMessage(this.vari[0].ENTER_VALID_LOGIN_ID);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK)
                    .then(() => {
                        this.focusGridLoginIdField();
                    });
                break;
            }
        }
        return {
            exists: exists,
            params: params,
        }
    }

    saveProgramToPlanApprovalRelation(recordsToSave: GdProgramToLoginDTO[]) {
        let requestParams = this.prepareSaveRequestParams(recordsToSave);
        let params: SaveUpdateGdProgramToLoginRequestDTO = requestParams.params;
        let exists = requestParams.exists;
        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            params.queryLbu = this.domain.userData.usingChildren;
            this.programToPlanApprovalRelationFormViewService.saveUpdateGdProgramToLogin(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    if (data.message == "ENTER_VALID_LOGIN_ID") {
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK)
                            .then(() => {
                                this.focusGridLoginIdField();
                            });
                    } else {
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.multiSelectFormViewFindForm = false;
                    this.loadProgramToPlanApprovalRelationData();
                }
            });
        }
    }

    fetchProgramToPlanApprovalRelDataFromDb(programCodeData: GProgramCode): Promise<boolean> {
        if (objectIsEmpty(programCodeData)) {
            this.domain.currentLoginIdData = [];
            return Promise.resolve(false);
        } else {
            let params: GdProgramToLoginListRequestDTO = {
                "programCode":  programCodeData.programCode,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
                "queryLbu":     this.domain.userData.usingChildren
            };
            return firstValueFrom(this.programToPlanApprovalRelationFormViewService.getGdProgramToLoginList(params))
                .then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            return false;
                        });
                    } else {                        
                        this.domain.currentLoginIdData = lodash.get(data, 'gdProgrmaToLoginList', []);
                        return true;
                    }
                });
        }
    }

    rowCancelChanges() {
        this.selectedRelationIndex = this.programToPlanApprovalRelationGridData.indexOf(this.selectedRelation);
        if (this.relationNewRecord) {
            this.programToPlanApprovalRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.programToPlanApprovalRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.programToPlanApprovalRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.selectedRelation = this.programToPlanApprovalRelationGridData[this.selectedRelationIndex];
                }
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
            }
        } else {
            this.selectedRelation = lodash.cloneDeep(this.selectedRelationCopy);
            this.programToPlanApprovalRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        }
        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    onLoginIdValueChanged(e: ValueChangedEvent) {
		this.selectedRelation.loginid = e.value;
        this.relationDataEdited = true;
	}

    disabledCreateRelation() {
        return !this.domain.currentSelectedRecord || this.relationDataEdited || this.domain.isViewOnly()
            || !this.canEditRelationRecordBasedOnBu(this.domain.currentSelectedRecord.businessUnit);
    }

    disabledDeleteRelation() {
        return !this.domain.currentSelectedRecord || this.relationDataEdited  || this.domain.isViewOnly() 
            || this.disableDeleteButton || (this.selectedRelation && this.userData.businessUnit != this.selectedRelation.businessUnit);
    }

    disableSaveRelation() {
        return !this.relationDataEdited || this.domain.isViewOnly();
    }

    insertMultiplePlanApprRel() {
        this.multiSelectFormViewFindForm = true;
        this.openLoginIdFindForm();
    }

    openLoginIdFindForm(index?: number) {
        if (index != undefined) {
            this.formViewGridkey = this.dataGrid.getGridInstance().getKeyByRowIndex(index);
            if (this.formViewGridkey != this.selectedRelation) {
                return;
            }
            this.originalProgramToPlanApprovalRelationGridData = lodash.cloneDeep(this.programToPlanApprovalRelationGridData);
            this.oldRecord = this.formViewGridkey;
            this.multiSelectFormViewFindForm = false;
        }
        this.loginIdFindFormComponent.showFindForm(null, this.multiSelectFormViewFindForm);
    }

    loginIdFindFormOkClicked(rows: LoginIdFindFormEvent) {
        if (this.multiSelectFormViewFindForm) {
            rows.forEach(item => {
                item.loginid = item.loginId;
            });
            this.saveProgramToPlanApprovalRelation(rows);
        } else {
            this.formViewGridkey.loginid = rows[0].loginId;
            this.formViewGridkey.firstname = rows[0].firstName;
            this.formViewGridkey.lastname = rows[0].lastName;
            this.formViewGridkey.businessUnit = this.userData.businessUnit;
            this.formViewGridkey.origBusinessUnit = rows[0].businessUnit;
            this.relationDataEdited = true;
        }
    }

    loadProgramToPlanApprovalRelationData() {
        this.fetchProgramToPlanApprovalRelDataFromDb(this.domain.currentSelectedRecord).then(success => {
            if (success) {
                this.programToPlanApprovalRelationGridData = this.domain.currentLoginIdData;
                this.selectedRelation = this.programToPlanApprovalRelationGridData[0] ? this.programToPlanApprovalRelationGridData[0] : {};
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    refreshProgramToPlanApprovalRelationGrid() {
        this.programToPlanApprovalRelationGridData = this.domain.currentLoginIdData;
        if (this.programToPlanApprovalRelationGridData && this.programToPlanApprovalRelationGridData.length > 0) {
            this.selectedRelation = this.programToPlanApprovalRelationGridData[0];
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        }
        this.relationDataEdited = false;
        this.multiSelectFormViewFindForm = false;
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
