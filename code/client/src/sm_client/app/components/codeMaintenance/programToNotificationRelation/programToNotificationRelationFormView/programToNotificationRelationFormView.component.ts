'use strict';
import * as lodash from 'lodash';
import { ProgramToNotificationRelationFormViewService } from './programToNotificationRelationFormView.svc';
import { OnInit, OnDestroy, ViewChild, AfterViewInit, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { ProgramToNotificationRelationDomain } from '../programToNotificationRelation.domain';
import { ProgramToNotificationRelationService } from '../programToNotificationRelation.svc';
import { ProgramToNotificationRelationCommonController } from '../programToNotificationRelationCommon.controller';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { FactoryDisposionCommentRelDTO } from 'src/sm_client/app/common/dataservice/dto/factoryDisposionCommentRelDTO.model';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';
import { GtProgramToLoginResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtProgramToLoginResponseDTO.model';
import { GtProgramToLoginRequestListDTO } from 'src/sm_client/app/common/dataservice/dto/gtProgramToLoginRequestListDTO.model';
import { GtProgramToLoginRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtProgramToLoginRequestDTO.model';
import { FindFormLoginIdDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdDTO.model';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ColumnEditCellTemplateData } from 'devextreme/ui/data_grid';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';

@Component({
	selector:    'program-to-notification-relation-form-view',
	templateUrl: './programToNotificationRelationFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        LoginIdFindFormComponent,
        DxTextBoxModule
    ],})
export class ProgramToNotificationRelationFormViewComponent extends ProgramToNotificationRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    loginIdFindFormComponent = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindFormComponent.componentSetter(element);
    }
    @ViewChild(GridComponent) dataGrid: GridComponent;
    programToNotificationRelationFormViewService: ProgramToNotificationRelationFormViewService;
    programToNotificationRelationGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    programToNotificationRelationGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    programToNotificationRelationGridConfig: TipGridConfig<GtProgramToLoginResponseDTO>;
    programToNotificationRelationGridHelper: GridHelper;
    disableDeleteButton: boolean;
    relationDataEdited: boolean;
    relationNewRecord: boolean;
    multiSelectLoginIdFindForm: boolean;
    newRec: number;
    selectedRelation: FactoryDisposionCommentRelDTO;
    selectedRelationCopy: FactoryDisposionCommentRelDTO;
    selectedRelationIndex: number;

    constructor(programToNotificationRelationFormViewService: ProgramToNotificationRelationFormViewService, programToNotificationRelationDomain: ProgramToNotificationRelationDomain, programToNotificationRelationService: ProgramToNotificationRelationService, tipSharedService: TipSharedService, router: Router) {
        super('programToNotificationRelationFormView', programToNotificationRelationDomain, programToNotificationRelationService, tipSharedService, router);
        this.programToNotificationRelationFormViewService = programToNotificationRelationFormViewService;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, 'PROGRAM_CODE_CHANGED', () => {
            this.refreshProgramToNotificationRelationGrid(); 
        });
        this.programToNotificationRelationGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PROGRAM_TO_NOTIFICATION_GROUP_RELATION_GRID_CONTAINER;
        this.programToNotificationRelationGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PROGRAM_TO_NOTIFICATION_GROUP_RELATION_GRID_GENERIC_NAME;
        this.setFlags(false);
        this.multiSelectLoginIdFindForm = false;
        this.disableDeleteButton = false;
        this.newRec = 0;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.programToNotificationRelationGridHelper = new GridHelper(this.angularDataService, this.programToNotificationRelationGridContainer, this.programToNotificationRelationGridGenericName, this.dataGrid.getGridInstance());
        this.loadGridConfigAndData();
    }

    loadGridConfigAndData() {
        this.programToNotificationRelationGridConfig = this.getListGridConfigs();
        this.loadProgramToNotificationData();
    }

    loadProgramToNotificationData() {
        this.fetchProgramToNotificationRelDataFromDb(this.domain.currentSelectedRecord).then(success => {
            if (success) {
                this.disableDeleteButton = lodash.size(this.domain.programToNotificationData) < 1;
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    refreshProgramToNotificationRelationGrid() {
        if (this.domain.programToNotificationData && this.domain.programToNotificationData.length > 0) {
            this.newRec = 0;
            this.selectedRelationIndex = 0;
            this.selectedRelation = this.domain.programToNotificationData[this.selectedRelationIndex];
            let dataGrid = this.dataGrid.getGridInstance();
            dataGrid.selectRows([this.selectedRelation], false);
        }
        this.setFlags(false);
    }

    addLoginIdlRelation() {
        this.setFlags(true);
        let params: GtProgramToLoginResponseDTO = {
            "origBusinessUnit": this.domain.currentSelectedRecord.businessUnit,
            "businessUnit":     this.userData.businessUnit,
            "programCode":      this.domain.currentSelectedRecord.programCode,
            "isNew":            true,
            "loginid":          ""
        };
        this.domain.programToNotificationData.push(params);
        this.selectedRelationIndex = this.domain.programToNotificationData.length - 1;
        this.selectedRelation = this.domain.programToNotificationData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
    }

    deleteLoginIdRelation() {
        this.warningMessage = this.getVariMessage("DELETE_RECORD_CONFIRM");
        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO).then((res) => {
            if(res == MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params: GtProgramToLoginResponseDTO = lodash.cloneDeep(this.selectedRelation);
        this.programToNotificationRelationFormViewService.deleteGtProgramToLoginRel(params).subscribe(data => {
            if (!data.success && data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.programToNotificationData.splice(this.selectedRelationIndex, 1);
                if (this.domain.programToNotificationData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.domain.programToNotificationData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.domain.programToNotificationData[this.selectedRelationIndex];
                    }
                    let dataGrid = this.dataGrid.getGridInstance();
                    dataGrid.selectRows([this.selectedRelation], false);
                }
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    saveLoginIdRelation() {
        if (isNullOrEmptyString(this.selectedRelation.loginid)) {
            this.warningMessage = this.getVariMessage("INVALID_LOGINID");
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return;
        }

        if (this.domain.programToNotificationData.map(item => {
            return item.loginid;
        }).indexOf(this.selectedRelation.loginid) != this.domain.programToNotificationData.map(item => {
            return item.loginid;
        }).lastIndexOf(this.selectedRelation.loginid)) {
            this.warningMessage = this.getVariMessage("DUPLICATE_PROGRAM_CODE_TO_LOGIN_ID_REL_EXIST");
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return;
        }

        this.dataGrid.getGridInstance().saveEditData();
        this.saveProgramToNotificationRel(this.domain.programToNotificationData);
    }

    saveProgramToNotificationRel(resp: GtProgramToLoginRequestDTO[]) {
        this.newRec = this.selectedRelationIndex;
        let param: GtProgramToLoginRequestListDTO = {
            "programCode":             this.domain.currentSelectedRecord.programCode,
            "gtProgramToLoginRequest": lodash.cloneDeep(resp),
            "businessUnit":            this.userData.businessUnit
        };

        return this.programToNotificationRelationFormViewService.saveUpdateProgramToLoginRelList(param).subscribe(data => {
            // TODO: Fix hlog usage - $log.info("saveDmCategoryData:", data);
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.setFlags(false);
                this.domain.programToNotificationData = data.gtProgramToLoginList;
            }
        });
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.domain.programToNotificationData.splice(this.selectedRelationIndex, 1);
            if (this.domain.programToNotificationData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.domain.programToNotificationData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.domain.programToNotificationData[this.selectedRelationIndex];
                }
                let dataGrid = this.dataGrid.getGridInstance();
                dataGrid.selectRows([this.selectedRelation], false);
            }
        } else {
            this.selectedRelation = lodash.cloneDeep(this.selectedRelationCopy);
            this.domain.programToNotificationData[this.selectedRelationIndex] = this.selectedRelation;
        }
        this.setFlags(false);
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.programToNotificationRelationGridContainer, true); //Load default config from Grid Component
        gridConfig.columns = this.programToNotificationRelationFormViewService.getListGridColumns(this.vari[0]);
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            e.component.beginUpdate();
            superOnContentReady(e);
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            if (this.domain.programToNotificationData && this.domain.programToNotificationData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && !this.newRec) {
                    e.component.selectRowsByIndexes([0]);
                    this.selectedRelationIndex = 0;
                    this.selectedRelation = this.domain.programToNotificationData[this.selectedRelationIndex];
                } else {
                    e.component.selectRowsByIndexes([this.newRec]);
                }
            } else {
                this.selectedRelation = null;
                this.disableDeleteButton = true;
            }
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (this.relationDataEdited == false) {
                this.selectedRelationIndex = this.domain.programToNotificationData.indexOf(e.selectedRowsData[0]);
                this.selectedRelation = this.domain.programToNotificationData[this.selectedRelationIndex];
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
            if (e.data && e.data.businessUnit != this.userData.businessUnit) {
                this.disableDeleteButton = true;
                e.component.columnOption("loginid", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("loginid", "allowEditing", true);
            }
            if (this.relationDataEdited == false) {
                this.newRec = this.domain.programToNotificationData.indexOf(e.data);
                e.component.selectRowsByIndexes([this.newRec]);
                this.selectedRelationCopy = lodash.cloneDeep(this.selectedRelation);
            }
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            let index = this.domain.programToNotificationData.indexOf(e.data);
            if (this.relationDataEdited == true && index != this.selectedRelationIndex) {
                e.cancel = true;
            }
        };

        return gridConfig;
    }

    //Find Form Start
    openGridLoginIdFindForm(index: number) {
        this.selectedRelationIndex = index;
        this.multiSelectLoginIdFindForm = false;
        this.loginIdFindFormComponent
            .loadComponent()
            .then(element => {
                element.showFindForm(null, this.multiSelectLoginIdFindForm);
            });
    }

    openLoginIdFindForm() {
        this.multiSelectLoginIdFindForm = true;
        this.loginIdFindFormComponent.loadComponent().then(element => {
            element.showFindForm(null, this.multiSelectLoginIdFindForm);
        });
    }

    loginIdFindFormGridClickOK(data: FindFormLoginIdDTO[]) {
        if (this.multiSelectLoginIdFindForm) {
            this.saveProgramToNotificationRelMul(data);
        } else {
            let exist = false;
            for (let j = 0; j < this.domain.programToNotificationData.length; j++) {
                if (data[0].loginId === this.domain.programToNotificationData[j].loginid) {
                    exist = true;
                    break;
                } else {
                    exist = false;
                }
            }
            if (!exist) {
                this.domain.programToNotificationData[this.selectedRelationIndex].loginid = data[0].loginId;
                this.domain.programToNotificationData[this.selectedRelationIndex].businessUnit = this.userData.businessUnit;
                this.domain.programToNotificationData[this.selectedRelationIndex].programCode = this.domain.currentSelectedRecord.programCode;
                this.domain.programToNotificationData[this.selectedRelationIndex].origBusinessUnit =  data[0].businessUnit;
                this.domain.programToNotificationData[this.selectedRelationIndex].firstname =  data[0].firstName;
                this.domain.programToNotificationData[this.selectedRelationIndex].lastname =  data[0].lastName;
                this.relationDataEdited = true;
                this.domain.setRecordEdited(true);
            } else {
                this.warningMessage = this.getVariMessage("DUPLICATE_PROGRAM_CODE_TO_LOGIN_ID_REL_EXIST");
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        }
    }
    //Find Form End

    saveProgramToNotificationRelMul(data: FindFormLoginIdDTO[]) {
        if (data.length == 0) {
            return;
        }

        let exist = data.some(item => this.domain.programToNotificationData.some(item2 => item2.loginid == item.loginId));
        if (exist) {
            this.warningMessage = this.getVariMessage("DUPLICATE_PROGRAM_CODE_TO_LOGIN_ID_REL_EXIST");
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return;
        }

        let relationList = [];
        data.forEach((element) => {
            let relationRecord = {
                "loginid":          element.loginId,
                "lastname":         element.lastName,
                "firstname":        element.firstName,
                "programCode":      this.domain.currentSelectedRecord.programCode,
                "businessUnit":     this.userData.businessUnit,
                "origBusinessUnit": element.businessUnit,
                "isNew":            true
            };
            relationList.push(relationRecord);
        });
        this.saveProgramToNotificationRel(relationList);
    }

    setFlags(flag: boolean) {
        this.relationDataEdited = flag;
        this.relationNewRecord = flag;
        this.domain.setRecordEdited(flag);
    }

    onLoginIdValueChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData) {
        options.data.loginid = e.value ? e.value.toLowerCase() : '';
        this.relationDataEdited = true;
        this.domain.setRecordEdited(true);
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.getVariMessage('SAVE_DATA_WARNING');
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
}// Missing CommonModule export
