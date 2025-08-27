// LINT_TAG B421DBEF774B3DE45C1A0952355D97617E16953F9B6B83491EC316FB26CB2AEE
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TmPersonnelMasterCommonController } from './tmPersonnelMasterCommon.controller';
import { TmPersonnelMasterDomain } from './tmPersonnelMaster.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TmPersonnelMasterService } from './tmPersonnelMaster.svc';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { showModal } from '../../../../utils/htmlComponentUtils';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TmPersonnelAudit } from 'src/sm_client/app/common/dataservice/domain/tmPersonnelAudit.model';
import { TmPersonnelBumAudit } from 'src/sm_client/app/common/dataservice/domain/tmPersonnelBumAudit.model';
import { CodeMaintenanceDepartmentListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/codeMaintenanceDepartmentListRequestDTO.model';
import { TmParametersRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tmParametersRequestDTO.model';
import { TmPersonnelMasterSaveUpdateDTO } from 'src/sm_client/app/common/dataservice/dto/tmPersonnelMasterSaveUpdateDTO.model';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { TmPersonnelMasterAuditRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tmPersonnelMasterAuditRequestDTO.model';
import { TmPersonnelDTO } from 'src/sm_client/app/common/dataservice/dto/tmPersonnelDTO.model';
import { PersonnelToSkillRelPromptComponent } from 'src/sm_client/app/components/common/personnelToSkillRelPrompt/personnelToSkillRelPrompt.component';

@Component({
    selector: 'tm-personnel-master',
    templateUrl: './tmPersonnelMaster.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        DxHtmlEditorModule,
        FormsModule,
        PersonnelToSkillRelPromptComponent,
        GridComponent
    ],    
})
export class TmPersonnelMasterComponent extends TmPersonnelMasterCommonController implements OnInit, OnDestroy {
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(PersonnelToSkillRelPromptComponent) personnelToSkillRelPromptComponent: PersonnelToSkillRelPromptComponent;
    @ViewChild("commentAuditContainer") commentAuditContainerComponent: DxHtmlEditorComponent;
    tmPersonnelMasterService: TmPersonnelMasterService;
    tmPmHistoryListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    tmPmHistoryListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    tmPmHistoryListGridConfig: TipGridConfig<TmPersonnelBumAudit | TmPersonnelAudit>;
    tmPmHistoryListGridHelper: GridHelper;
    tmPmHistoryList: TmPersonnelAudit[] | TmPersonnelBumAudit[];
    showTmPmAuditModal: boolean;
    tmPmModalHeaderLable: string;
    commentSectionShow: boolean;
    commentText: string;

    constructor(tmPersonnelMasterDomain: TmPersonnelMasterDomain, tmPersonnelMasterService: TmPersonnelMasterService, tipSharedService: TipSharedService) {
        super('tmPersonnelMaster', tmPersonnelMasterDomain, tmPersonnelMasterService, tipSharedService);
        this.domain = tmPersonnelMasterDomain;
        this.tmPersonnelMasterService = tmPersonnelMasterService;
        this.tmPmHistoryListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_PM_HISTORY_LIST_GRID_CONTAINER;
        this.tmPmHistoryListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_PM_HISTORY_LIST_GRID_GENERIC_NAME;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "OPEN_AUDIT_TRAIL", () => {
            this.loadTmPmHistoryData();
        });
        this.subscribeToEventQueueService(this.domain, "SHOW_PERSONNEL_TO_SKILL_PROMPT", (event) => {
            this.personnelToSkillRelPromptComponent.showPersonnelToSkillRelPromptModal(event.payload.oldRecord, event.payload.newRecord);
        });
        this.domain.onBusinessUnitUpdated(this.userData);
        this.loadTmPwAdmin();
        this.getSetupParams();
        this.getDepartmentList();
        super.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadTmPwAdmin() {
        if (!this.domain.tmPwadmin || !this.domain.tmPwadmin.businessUnit) {
            let params: BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.tmPersonnelMasterService.getTmPwadmin(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.tmPwadmin = data.tmPwadmin;
                }
            });
        }
    }

    deptEmpty() {
        return lodash.get(this.domain, 'tmPwadmin.personnelAccess') == 1 && isNullOrEmpty(this.userData.deptResp);
    }

    triggerSave() {
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.SAVE_CHANGES);
    }

    cancelData() {
        if (this.domain.newRecord) {
            if (this.domain.currentSelectedRecord) {
                this.domain.saveCancel();
                this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.CANCEL_CHANGES);
            } else {
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        } else {
            this.domain.saveCancel();
            this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.CANCEL_CHANGES);
        }
        this.domain.loginIdModified = false;
    }

    createNewSegment() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.CREATE_RECORD);
    }

    triggerDelete() {
        this.warningMessage = this.getVariMessage('DELETE_RECORD_CONFIRM');
        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSegment();
                }
            });
    }

    deleteSegment() {
        let recordToDelete = lodash.cloneDeep(this.domain.currentSelectedRecord);
        this.convertDate(recordToDelete);

        let params: TmPersonnelMasterSaveUpdateDTO = {
            "isNew":          false,
            "tmPersonnelDTO": recordToDelete,
            "businessUnit":   this.userData.businessUnit,
            "isNewBuRecord":  false,
            "bypassValidation":  true
        };
        params.tmPersonnelDTO.RStatus = "I";

        this.tmPersonnelMasterService.saveOrUpdatePersonnelMaster(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('saveOrUpdatePersonnelMaster: ', data);
                if (data && data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                    if (index != -1) {
                        this.domain.originalGridData.splice(index, 1);
                    }
                    this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.currentGridResults.length > 0) {
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                        }
                        this.domain.saveCancel();
                        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
                    } else {
                        this.domain.currentSelectedRecord = {};
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            });
    }

    reactivateSegment() {
        let warningMessage = this.getVariMessage('REACTIVATE_CONFIRMATION_MESSAGE');
        warningMessage = warningMessage.replace("%1%", this.getVariMessage('PERSONNEL_MASTER'));
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    let recordToReactivate = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    this.convertDate(recordToReactivate);
                    let params: TmPersonnelMasterSaveUpdateDTO = {
                        "isNew":          false,
                        "tmPersonnelDTO": recordToReactivate,
                        "businessUnit":   this.userData.businessUnit,
                        "isNewBuRecord":  false,
                        "bypassValidation":  true
                    };
                    params.tmPersonnelDTO.RStatus = "A";

                    this.tmPersonnelMasterService.saveOrUpdatePersonnelMaster(params)
                        .subscribe(data => {
                            // TODO: Fix hlog usage - $log.info('saveOrUpdatePersonnelMaster: ', data);
                            if (data && data.message) {
                                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                            } else {
                                let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                                if (index != -1) {
                                    this.domain.originalGridData.splice(index, 1);
                                }
                                this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                                if (this.domain.currentGridResults.length > 0) {
                                    if (this.domain.currentRecordIndex == 0) {
                                        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                                    } else {
                                        this.domain.currentRecordIndex--;
                                        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                                    }
                                    this.domain.saveCancel();
                                    this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
                                } else {
                                    this.domain.currentSelectedRecord = {};
                                    this.domain.saveCancel();
                                    this.navToQueryTab();
                                }
                            }
                        });
                }
            });
    }

    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record: TmPersonnelDTO) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
    }

    allowPrev () {
        return (this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0) ? true : false;
    }

    allowNext () {
        return (this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < (this.domain.currentGridResults.length - 1)) ? true : false;
    }

    loadTmPmHistoryData() {
        let fromScreen = this.tipSharedService.stateInfoService.getCurrentState() == "app.trainingmanagement.tmpersonnelmaster.personnelmaster" ? "TM_PM" : "TM_PM_BUM";
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.pisn > 0) {
            let params: TmPersonnelMasterAuditRequestDTO = {
                "pisn":                this.domain.currentSelectedRecord.pisn,
                "businessUnit":        this.domain.currentSelectedRecord.businessUnit,
                "isFromTmPmBumScreen": fromScreen == "TM_PM_BUM" ? true : false
            };

            this.tmPersonnelMasterService.getTmPmHistoryList(params).subscribe(data =>{
                if (data && data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else if(data) {
                    let gridData: TmPersonnelAudit[] | TmPersonnelBumAudit[] = [];
                    if (fromScreen == "TM_PM_BUM") {
                        gridData = data.tmPersonnelBumAuditList || [];
                    } else {
                        gridData = data.tmPersonnelAuditList || [];
                    }
                    this.openTmPmHistoryModal(fromScreen, gridData);
                }
            });
        }
    }

    openTmPmHistoryModal(fromScreen: string, gridData: TmPersonnelAudit[] | TmPersonnelBumAudit[]) {
        this.commentSectionShow = true;
        this.tmPmModalHeaderLable = "";
        this.showTmPmAuditModal = true;
        showModal("#tmPmHistoryModal");
        setTimeout(() => {
            this.tmPmHistoryListGridHelper = new GridHelper(this.angularDataService, this.tmPmHistoryListGridContainer, this.tmPmHistoryListGenericName, this.dataGrid.getGridInstance());
            this.setEditorConfig();
            this.tmPmHistoryListGridConfig = this.getTmPmHistoryGridConfig(fromScreen);
            this.tmPmHistoryList = [];
            this.tmPmHistoryList = gridData;
            if (fromScreen == "TM_PM") {
                this.tmPmModalHeaderLable = this.getVariMessage('PERSONNEL_MASTER_AUDIT_TRAIL');
            } else if (fromScreen == "TM_PM_BUM") {
                this.tmPmModalHeaderLable = this.getVariMessage('PERSONNEL_MASTER_BUM_AUDIT_TRAIL');
                this.commentSectionShow = false;
            }
            this.dataGrid.getGridInstance().refresh();
        }, 0);
    }

    getTmPmHistoryGridConfig(fromScreen: string): TipGridConfig<TmPersonnelBumAudit | TmPersonnelAudit> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.tmPmHistoryListGridContainer); //Load default config from Grid Component
        if (fromScreen == "TM_PM") {
            gridConfig.columns = this.tmPersonnelMasterService.getTmPmRecHistoryListGridColumns(this.vari[0]);
        } else if (fromScreen == "TM_PM_BUM") {
            gridConfig.columns = this.tmPersonnelMasterService.getTmPmBumHistoryListGridColumns(this.vari[0]);
        }
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 300;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
        };
        gridConfig.onRowClick = (e) =>{
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && fromScreen == "TM_PM") {
                this.commentText = e.data ? e.data.commentsTextString : "";
            }
        };
        gridConfig.stateStoring = this.tmPmHistoryListGridHelper.initGridStateStoring(this.domain.gridSettings);
        return gridConfig;
    }

    getDepartmentList() {
        // TODO: Fix hlog usage - $log.info('departmentList');
        if (!this.domain.departmentList || this.domain.departmentList.length == 0) {
            let params: CodeMaintenanceDepartmentListRequestDTO = {
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit,
                "includeChild": false
            };
            this.tmPersonnelMasterService.getDepartmentListForCodeMaintenance(params)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('departmentList: ', data);
                    if (data.message) {
                        this.warningMessage = data.message;
                        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.departmentList = data.departmentList;
                        this.domain.departmentList.sort((a, b) => {
                            if (a.deptNumber ===  b.deptNumber) {
                                return a.deptCode > b.deptCode ? 1 : -1;
                            }
                            return a.deptNumber > b.deptNumber ? 1 : -1;
                        });
                    }
                });
        }
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.commentAuditContainerComponent, editorConfig);
    }

    tmPmAuditOkClicked() {
        this.showTmPmAuditModal = false;
    }

    getSetupParams() {
        let params: TmParametersRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.tmPersonnelMasterService.getTmParameters(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                showModal("#tmSkillLevelParentWarningModal");
            } else {
                this.domain.tmSetup = data.setup;
            }
        });
    }
}
