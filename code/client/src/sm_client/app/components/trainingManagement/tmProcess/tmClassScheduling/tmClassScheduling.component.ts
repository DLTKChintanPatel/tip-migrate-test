'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TmClassSchedulingService } from './tmClassScheduling.service';
import { TmClassSchedulingDomain } from './tmClassScheduling.domain';
import { TmClassSchedulingCommonController } from './tmClassSchedulingCommon.controller';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TmTrainingClassHist } from 'src/sm_client/app/common/dataservice/domain/tmTrainingClassHist.model';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TmClassHistRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tmClassHistRequestDTO.model';
import { TmClassScheduleDTO } from 'src/sm_client/app/common/dataservice/dto/tmClassScheduleDTO.model';
import { SaveClassSchedulingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveClassSchedulingRequestDTO.model';
import { Properties } from 'devextreme/ui/html_editor';
import { TmParametersRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tmParametersRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { TmPersonnelMasterQueryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tmPersonnelMasterQueryListRequestDTO.model';

@Component({
    selector: 'tm-class-scheduling',
    templateUrl: './tmClassScheduling.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,        RouterModule,        DxHtmlEditorModule,        GridComponent,        FormsModule
    ],    
})
export class TmClassSchedulingComponent extends TmClassSchedulingCommonController  implements OnInit, OnDestroy {
    tmTrainingClassAuditContainer: GRID_CONTAINERS_GENERIC_NAMES;
    tmTrainingClassAuditGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    tmTrainingClassAuditGridConfig: TipGridConfig<TmTrainingClassHist>;
    tmTrainingClassHistList: TmTrainingClassHist[];
    instructorHistCommentsAttachSettings: TipAttachmentSettings;
    classPurposeHistAttachments: TipAttachmentSettings;
    tmTrainingClassHistInstructorMemo: string;
    tmTrainingClassHistPurposeMemo: string;

	@ViewChild(GridComponent) auditDataGrid: GridComponent;
    @ViewChild("classPurposeHistContainer") classPurposeHistContainer: DxHtmlEditorComponent;
    @ViewChild("instructorCommentsHistContainer") instructorCommentsHistContainer: DxHtmlEditorComponent;
    
    constructor(tmClassSchedulingService: TmClassSchedulingService, domain: TmClassSchedulingDomain, tipSharedService: TipSharedService, private router: Router) {
        super('tmClassScheduling', domain, tmClassSchedulingService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
        this.setAccess();
        this.getSetupParams();
        this.loadTmPwAdmin();
        this.tmTrainingClassAuditContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_TRAINING_CLASS_AUDIT_GRID_CONTAINER;
        this.tmTrainingClassAuditGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_TRAINING_CLASS_AUDIT_GENERIC_NAME;
        if (!this.domain.startMs) {
            this.domain.startMs = this.tipSharedService.angularDataService.getStartMs();
        }

        let params: TmPersonnelMasterQueryListRequestDTO = {
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit
        };
        this.angularDataService.getPersonnelMasterList(params).subscribe(data => {
            if (data.body && !data.body.message && data.body.tmPersonnelDTO && data.body.tmPersonnelDTO.length > 0) {
               this.domain.userPersonnelInfo = data.body.tmPersonnelDTO;
            }
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setEditorConfigForRemarksHist();
        this.setEditorConfigForClassPurposeHist();
    }
    
    setAccess(): void {
        this.domain.accessType = this.userData.menuAccessMap[this.domain.menuAccessKey]?.accessType;
        this.domain.classAccessType = this.userData.menuAccessMap.TMtsFormView671?.accessType;
        this.domain.schedulingAccessType = this.userData.menuAccessMap.TMtsScheduling671?.accessType;
        this.validateUnAuthorizedAccess(this.domain.menuAccessKey, "NOT_AUTHORIZED");
        this.domain.setViewOnly(this.domain.accessType != 'E');
        
    }

    getSetupParams(): void {
        let params: TmParametersRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.tmClassSchedulingService.getTmParameters(params).subscribe(data =>{
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.tmSetup = data.setup;
            }
        });
    }

    loadTmPwAdmin(): void {
        if (!this.domain.tmPwadmin || !this.domain.tmPwadmin.businessUnit) {
            let params: BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.tmClassSchedulingService.getTmPwadmin(params).subscribe(data =>{
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.tmPwadmin = data.tmPwadmin;
                }
            });
        }
    }

    setEditorConfigForRemarksHist(): void {
        let editorConfig: Properties = getDefaultHtmlEditorConfig();
        editorConfig.height = 150;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.instructorCommentsHistContainer, editorConfig);
    }

    setEditorConfigForClassPurposeHist(): void {
        let editorConfig: Properties = getDefaultHtmlEditorConfig();
        editorConfig.height = 150;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.classPurposeHistContainer, editorConfig);
    }

    trainingClassDescChanged(value){
        if(this.domain.currentSelectedRecord){
            this.domain.currentSelectedRecord.trainingClassDesc = value.currentTarget.value;
        }
    }

    triggerSave(): void {
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.SAVE_CHANGES);
    }

    cancelData(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBars).then(() => {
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
        });
    }

    createNewSegment(): void {
        this.router.navigate([this.navigationService.getRouteForState('app.trainingmanagement.tmclassscheduling.tmclass')]), { queryParams: {},  { "reload": 'app.trainingmanagement.tmclassscheduling.tmclass' } });
        this.domain.createRecord();
        this.domain.currentSelectedRecord = this.domain.getNewRecord(this.userData);
    }

    triggerDelete(): void {
        this.showMessageBox("DELETE_RECORD_CONFIRM", MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteSegment();
            }
        });
    }

    deleteSegment(): void {
        let params: SaveClassSchedulingRequestDTO = {
            "isNew":              false,
            "tmClassScheduleDTO": this.domain.currentSelectedRecord as TmClassScheduleDTO,
            "businessUnit":       this.userData.businessUnit,
            "isClassUpdated":     true
        };
        params.tmClassScheduleDTO.RStatus = "I";
        this.convertDateBackToDbCompatible(params.tmClassScheduleDTO);
        this.tmClassSchedulingService.saveUpdateClassScheduling(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info('saveUpdateClassScheduling: ', data);
            if (data.message) {
                this.handleValidationErrors(data.message, this.domain.currentSelectedRecord);
                params.tmClassScheduleDTO.RStatus = "A";
            } else {
                let index: number = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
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
                    this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    this.domain.saveCancel();
                    this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
                } else {
                    this.domain.currentSelectedRecord = {};
                    this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    this.domain.saveCancel();
                    this.navToQueryTab();
                }
            }
        });
    }

    reactivateSegment(): void {
        let params: SaveClassSchedulingRequestDTO = {
            "isNew":              false,
            "tmClassScheduleDTO": this.domain.currentSelectedRecord as TmClassScheduleDTO,
            "businessUnit":       this.userData.businessUnit,
            "isClassUpdated":     true
        };
        params.tmClassScheduleDTO.RStatus = "A";
        this.convertDateBackToDbCompatible(params.tmClassScheduleDTO);
        this.tmClassSchedulingService.saveUpdateClassScheduling(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info('saveUpdateClassScheduling: ', data);
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                let index: number = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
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
                    this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    this.domain.saveCancel();
                    this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
                } else {
                    this.domain.currentSelectedRecord = {};
                    this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    this.domain.saveCancel();
                    this.navToQueryTab();
                }
            }
        });
    }

    prevRecord(): void {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord(): void {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord(): void {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord(): void {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    allowPrev(): boolean {
        return (this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0) ? true : false;
    }

    allowNext(): boolean {
        return (this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < (this.domain.currentGridResults.length - 1)) ? true : false;
    }

    trainingClassAuditDisabled(): boolean {
        return !this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.trainingClassSn;
    }

    trainingClassAudit(): void {
        this.tmTrainingClassHistInstructorMemo = "";
        this.tmTrainingClassHistPurposeMemo = "";
        this.instructorHistCommentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "TM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.instructorHistCommentsAttachSettings);

        this.classPurposeHistAttachments = {
            "isViewOnly":          true,
            "moduleType":          "TM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.classPurposeHistAttachments);

        let params: TmClassHistRequestDTO = {
            "trainngClassSn": this.domain.currentSelectedRecord.trainingClassSn,
            "businessUnit":   this.domain.currentSelectedRecord.businessUnit
        };
        this.tmClassSchedulingService.getTmTrainingClassHist(params).subscribe(data =>{
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.tmTrainingClassHistList = data.classHist;
                this.tmTrainingClassAuditGridConfig = this.getTrainingClassAuditGridConfig();
                showModal("#tmTrainingClassAudit");
            }
        });
    }

    getTrainingClassAuditGridConfig(): TipGridConfig<TmTrainingClassHist> {
        let gridConfig: TipGridConfig<TmTrainingClassHist> = GridComponent.getGridDefaultConfig(this.tmTrainingClassAuditContainer); //Load default config from Grid Component
        gridConfig.columns = this.tmClassSchedulingService.getClassAuditColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 250;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            let keys: TmTrainingClassHist[] = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                this.setAuditMemo(e.component.getSelectedRowsData()[0]);
            } else {
                this.setAuditMemo(e.component.getSelectedRowsData()[0]);
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setAuditMemo(e.data);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
        };
        return gridConfig;
    }

    setAuditMemo(record: TmTrainingClassHist): void {
        this.classPurposeHistAttachments.attachmentGrp = record.attachmentGrp;
        this.instructorHistCommentsAttachSettings.attachmentGrp = record.attachmentGrp2;
        if (record.tiMtsn && record.tiMtsn != 0) {
            let params: MemoRequestDTO = {
                "moduleType":   "TM",
                "rStatus":      "A",
                "mtsn":         record.tiMtsn,
                "businessUnit": this.userData.businessUnit
            };

            this.tmClassSchedulingService.getMemoText(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.tmTrainingClassHistInstructorMemo = data.text;
                }
            });
        } else {
            this.tmTrainingClassHistInstructorMemo = "";
        }
        if (record.tcMtsn && record.tcMtsn != 0) {
            let params: MemoRequestDTO = {
                "moduleType":   "TM",
                "rStatus":      "A",
                "mtsn":         record.tcMtsn,
                "businessUnit": this.userData.businessUnit
            };

            this.tmClassSchedulingService.getMemoText(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.tmTrainingClassHistPurposeMemo = data.text;
                }
            });
        } else {
            this.tmTrainingClassHistPurposeMemo = "";
        }
    }
}// Missing CommonModule export
