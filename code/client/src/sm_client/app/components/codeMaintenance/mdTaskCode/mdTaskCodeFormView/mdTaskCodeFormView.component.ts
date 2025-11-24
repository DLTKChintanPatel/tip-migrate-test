import { AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild, ViewChildren } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MdTaskCodeFormViewService } from './mdTaskCodeFormView.service';
import { MdTaskCodeDomain } from '../mdTaskCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX, MODULE_NAME } from 'src/sm_client/app/components/common/enums-angular';
import { DOMAIN_EVENT_TYPES } from '../../../../components/common/enums-angular';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import { SaveOrUpdateDmTaskCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveOrUpdateDmTaskCodeReqeustDTO.model';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { GTaskCode } from 'src/sm_client/app/common/dataservice/domain/gTaskCode.model';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import * as lodash from 'lodash';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@Component({
    selector: 'md-task-code-form-view',
    templateUrl: './mdTaskCodeFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceFormViewComponent,
    FormsModule,
    CommonModule,
    TipAttachmentBarComponent,
    DxHtmlEditorModule,
    TipAttributeDirectivesModule
  ]
})
export class MdTaskCodeFormView extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    mdTaskCodeFormViewService: MdTaskCodeFormViewService;
    angularDataService: AngularDataService;
    domain: MdTaskCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newMdTaskCodeRecord: any;
    record: GTaskCode;
    vari: any[];
    readOnly: boolean;
    tasksAttachSettings?: TipAttachmentSettings;

    @ViewChild("taskAttachments") taskAttachmentsComponent: TipAttachmentBarComponent;
    @ViewChild("commentsHtmlEditor") commentsHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    memoText?: string;
    dateModified: Date;
    prevMemoText?: string;
    memoTextEdited: boolean;
    memoLoading: boolean;
    commentChanged: boolean;
    constructor(mdTaskCodeFormViewService: MdTaskCodeFormViewService, angularDataService: AngularDataService,
        mdTaskCodeDomain: MdTaskCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("mdTaskCodeFormView", angularDataService, navigationService, mdTaskCodeDomain, tipSharedService, router);

        this.mdTaskCodeFormViewService = mdTaskCodeFormViewService;
        this.domain = mdTaskCodeDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};

        this.memoText = "";
        this.prevMemoText = "";

        this.setMemoAndAttachment();
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            if(this.record){
                this.record.taskPlanMtsn = 0;
                this.record.attachGrpTaskPlan = 0;
            }
            this.createNewComment();
            this.setMemoAndAttachment();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.recordChanged(this.domain.currentSelectedRecord);
            this.setMemoAndAttachment();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.SAVE_CHANGES, () => {
            TipAttachmentBarComponent.saveAttachmentBars([this.taskAttachmentsComponent]);
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
           TipAttachmentBarComponent.cancelAttachmentBars([this.taskAttachmentsComponent])
            .then(() => {
                this.setMemoAndAttachment();
            }) 
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() : void {
        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.commentChanged = false;
        }
        this.setEditorConfig();
        this.setMemoAndAttachment();
    }

    setMemoAndAttachment() : void {
        this.getTaskCodeMemoText();
        this.getAttachmentSettings();
    }

    validationCheck() {
        if (!this.record.taskCode) {
            let warningMessage = this.vari[0].PLEASE_ENTER_A_TASK_CODE_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_TASK_CODE_BEFORE_CONTINUING : 'PLEASE_ENTER_A_TASK_CODE_BEFORE_CONTINUING';
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        let numberOfCheckedModule = (this.record.appliesToAPQ == "T" ? 1 : 0) + 
                                    (this.record.appliesToCM == "T" ? 1 : 0) + 
                                    (this.record.appliesToDM == "T" ? 1 : 0);
        if (numberOfCheckedModule != 1) {
            this.showMessageBox("PLEASE_SELECT_ONE_AND_ONLY_ONE_MODULE", MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    saveData() {
        if (this.validationCheck()) {
            let params : SaveOrUpdateDmTaskCodeRequestDTO = {
                gtaskCode: {
                    ...this.record,
                    rstatus:                  this.domain.newRecord ? 'A' : this.record.rstatus,
                    appliesToDM:              this.record.appliesToDM,
                    appliesToAPQ:             this.record.appliesToAPQ,
                    appliesToCM:              this.record.appliesToCM,
                    header:                   this.record.header,
                    riskAssesmentRequired:    this.record.riskAssesmentRequired,
                    taskPlanCompletion:       this.record.taskPlanCompletion,
                    alwScheduleStatImpactApq: this.record.alwScheduleStatImpactApq,
                    taskApprovalRequired:     this.record.taskApprovalRequired,
                },
                businessUnit:    this.userData.businessUnit,
                taskPlanUpdated:  this.prevMemoText == this.memoText ? false : true,
                taskPlanText:    this.memoText,
                isNew:           this.domain.newRecord
            };
    
            this.mdTaskCodeFormViewService.updateSaveMdTaskCode(params).subscribe(data => {
                if (data?.message) {
                    let message = data.message;
                    this.warningMessage = this.getVariMessage(message);
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].TASK_CODE);
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else if (data?.gtaskCode) {
                    this.updateDmWhereUsedList();
                    this.updateRecordInGrid(data.gtaskCode);
                    this.codeMaintenanceFormViewComponent.changeRecordTo(data.gtaskCode);
                    this.domain.clearFlags();
                }
            });
        }
    }

    updateRecordInGrid(taskCodeRecord: GTaskCode) {
        this.domain.setCurrentSelectedRecord(taskCodeRecord);

        let originalGridData = this.domain.getOriginalGridData();
        let index = originalGridData.findIndex(item => item.taskCode === taskCodeRecord.taskCode);
        if(index != -1) {
            originalGridData[index] = taskCodeRecord;
        } else {
            originalGridData.push(taskCodeRecord);
        }
        this.domain.setOriginalGridData(originalGridData);

        let currentGridResults = this.domain.getCurrentGridResults();
        index = currentGridResults.findIndex(item => item.taskCode === taskCodeRecord.taskCode);
        if(index != -1) {
            currentGridResults[index] = taskCodeRecord;
        } else {
            currentGridResults.push(taskCodeRecord);
        }
        this.domain.setCurrentGridResults(currentGridResults);
    }

    getTaskCodeMemoText() {
        this.memoTextEdited = false;
        if (this.record.taskPlanMtsn && this.record.taskPlanMtsn > 0) {
            let params : MemoRequestDTO = {
                rStatus:      "A",
                mtsn:         this.record.taskPlanMtsn,
                moduleType:   "G",
                businessUnit: this.record.businessUnit
            };
            this.mdTaskCodeFormViewService.getMemoText(params)
                .subscribe(data => {
                    if (data?.message) {
                        let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.setCommentsElement(data?.memoHtml);
                        this.prevMemoText = data?.memoHtml;
                    }
                });
        } else {
            this.setCommentsElement("");
        }
    }

    setCommentsElement(memoHtml) {
        this.memoLoading = true;
        this.memoText = memoHtml;
        setTimeout(() => {
            this.memoLoading = false;
        }, 300);
    }

    createNewComment() : void {
        this.memoText = "";
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    if (!this.memoLoading) {
                        this.memoTextModified();
                    }
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        }
        setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
    }

    memoTextModified() {
        this.commentChanged = true;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    taskAttachmentSaveEvent(event) {
        this.record.attachGrpTaskPlan = event;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    getAttachmentSettings() {
        this.tasksAttachSettings = {
            isViewOnly:          this.readOnly || this.domain.currentSelectedRecord?.rstatus == 'I' || this.record.businessUnit != this.userData.businessUnit,
            moduleType:          "G",
            canInsertAttachment: true,
            maxAttachmentSize:   0,
            allowProprietary:    false,
            canShowProprietary:  true,
            businessUnit:        lodash.get(this.record, 'businessUnit', ''),
            attachmentGrp:       lodash.get(this.record, 'attachGrpTaskPlan', 0),
            viewingDoc:          false
        };
        this.setupAttachBars(this.tasksAttachSettings);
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

    getDate(date: Date) : string | null {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }

    recordChanged(record: GTaskCode) {
        this.record = record;
        this.readOnly = this.isRecordReadonly();
        if(this.record.dateModified) this.dateModified = new Date(this.record.dateModified);
        else this.dateModified = new Date("");
    }

	isRecordReadonly() : boolean {
		return this.domain.isViewOnly() 
			|| (objectIsEmpty(this.record) && !this.domain.isNewRecord()) 
			|| (this.record.businessUnit != this.userData.businessUnit) 
			|| this.domain.currentSelectedRecord?.rstatus == 'I';
	}

    dataModified() {
        this.domain.recordEdited = true;
    }

    appliesToAPQChanged() {
        this.codeMaintenanceFormViewComponent.valueChanged();
        this.domain.recordEdited = true;
        this.record.riskAssesmentRequired = this.record.appliesToAPQ ? this.record.riskAssesmentRequired : 'F';
        this.record.alwScheduleStatImpactApq = this.record.appliesToAPQ ? this.record.alwScheduleStatImpactApq : 'F';
        this.record.taskApprovalRequired = this.record.appliesToAPQ ? this.record.taskApprovalRequired : 'F';
        this.record.header = this.record.appliesToAPQ ? this.record.header : 'F';
        
    }

    checkBoxHelper() {
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    disableTaskCompletion() {
        return this.readOnly || this.record.appliesToDM != 'T';
    }

    headerChanged() {
        this.codeMaintenanceFormViewComponent.valueChanged();
        this.record.riskAssesmentRequired = this.record.header ? 'F' : this.record.riskAssesmentRequired ;
        this.record.taskApprovalRequired = this.record.header ? 'F' : this.record.taskApprovalRequired ;
    }

    updateDmWhereUsedList(): void {
        this.taskAttachmentsComponent.settings.prevAttachGrp = this.taskAttachmentsComponent.settings.attachmentGrp;
        this.taskAttachmentsComponent.settings.attachmentGrp = this.record.attachGrpTaskPlan;
        this.taskAttachmentsComponent.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, null,
            this.record.taskCode, "Task Instructions", null);
        this.taskAttachmentsComponent.settings.whereUsedModule = this.record.appliesToAPQ === "T" ? MODULE_NAME.APQ : 
                                                                 this.record.appliesToCM === "T" ? MODULE_NAME.CM : MODULE_NAME.DM;
        TipAttachmentBarComponent.updateDmWhereUsedList([this.taskAttachmentsComponent]);
    }
}
