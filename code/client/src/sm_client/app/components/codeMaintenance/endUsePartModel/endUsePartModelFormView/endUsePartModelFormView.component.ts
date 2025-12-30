'use strict';
import { EndUsePartModelCommonController } from '../endUsePartModelCommon.controller';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EndUsePartModelFormViewService } from './endUsePartModelFormView.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { EndUsePartModelDomain } from '../endUsePartModel.domain';
import { EndUsePartModelService } from '../endUsePartModel.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import { GModelNumber } from 'src/sm_client/app/common/dataservice/domain/gModelNumber.model';
import { objectIsEmpty, isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils'
import { dateToFrmtDateDetailed } from '../../../../utils/dateUtils';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from '../../../../utils/dxUtils/dxHtmlUtils';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
	selector: 'end-use-part-model-form-view',
	templateUrl: './endUsePartModelFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttachmentBarComponent,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class EndUsePartModelFormView extends EndUsePartModelCommonController implements OnInit, OnDestroy, AfterViewInit {
    endUsePartModelFormViewService: EndUsePartModelFormViewService;
    domain: EndUsePartModelDomain;
    record: GModelNumber;
    messageDialogBoxService: MessageDialogBoxService;
    commentEdited: boolean;
    commentsText: string;
    endUsePartModelService: EndUsePartModelService;
    commentsAttachSettings?: TipAttachmentSettings;
    @ViewChild("commentsAttachment") commentsAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("commentsHtmlEditor") commentsHtmlEditorComponent: DxHtmlEditorComponent;
    memoLoading: boolean;

    constructor(endUsePartModelFormViewService: EndUsePartModelFormViewService, endUsePartModelService: EndUsePartModelService, angularDataService: AngularDataService, 
        endUsePartModelDomain: EndUsePartModelDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("endUsePartModelFormView", angularDataService, navigationService, endUsePartModelDomain, tipSharedService, messageDialogBoxService, router);
        
        this.domain = endUsePartModelDomain;
        this.messageDialogBoxService = messageDialogBoxService;

        this.endUsePartModelFormViewService = endUsePartModelFormViewService;
        this.endUsePartModelService = endUsePartModelService;
        this.record = {};

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.commentEdited = false;
            this.changeRecordTo(this.getNewEndUsePartModelRecord());
            this.setMemoAndAttachment();
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
            this.setMemoAndAttachment();
        }
    }

    ngAfterViewInit(): void {
        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.commentEdited = false;
            this.changeRecordTo(this.getNewEndUsePartModelRecord());
            this.setMemoAndAttachment();
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
            this.setMemoAndAttachment();
        }
        this.setEditorConfig()
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "END_USE_PART_MODEL_RECORD_CHANGED", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
            this.setMemoAndAttachment();
        });
        this.subscribeToEventQueueService(this.domain, "CANCEL_END_USE_PART_MODEL_CHANGES", () => {
            TipAttachmentBarComponent.cancelAttachmentBars([this.commentsAttachmentBar])
                .then(() => {
                    this.changeRecordTo(this.domain.currentSelectedRecord);
                    this.setMemoAndAttachment();
                })
        });
        this.subscribeToEventQueueService(this.domain, "CREATE_END_USE_PART_MODEL_RECORD", () => {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.commentEdited = false;
            this.changeRecordTo(this.getNewEndUsePartModelRecord());
            this.setMemoAndAttachment();
        });
        this.subscribeToEventQueueService(this.domain, "DELETE_END_USE_PART_MODEL_RECORD", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
            this.setMemoAndAttachment();
        });
        this.subscribeToEventQueueService(this.domain, "SAVE_END_USE_PART_MODEL_CHANGES", () => {
            TipAttachmentBarComponent.saveAttachmentBars([this.commentsAttachmentBar])
                .then(() => {
                    this.saveData();
                });
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setMemoAndAttachment() {
        this.getCommentsMemoText();
        this.getAttachmentSettings();
    }

    getAttachmentSettings() {
        this.commentsAttachSettings = {
            "isViewOnly":          this.isFieldReadOnly(),
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        lodash.get(this.record, 'businessUnit', ''),
            "attachmentGrp":       lodash.get(this.record, 'attachmentGrp', 0),
            "viewingDoc":          false,
        };
        this.setupAttachBars(this.commentsAttachSettings);
    }

    commentsAttachmentSaveEvent(grp) {
        this.record.attachmentGrp = grp;
        this.valueChanged();
    }

    isFieldReadOnly() {
        return this.domain.screenReadOnly ||
            (this.domain.newRecord == false &&
                (objectIsEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.rstatus != 'A' ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit
                )
            );
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    if (!this.memoLoading) {
                        this.commentsUpdated();
                    }
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        }
        setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
    }

    setCommentsElement(memoHtml) {
        this.memoLoading = true;
        this.commentsText = memoHtml;
        setTimeout(() => {
            this.memoLoading = false;
        }, 300);
    }

    commentsUpdated() {
        this.commentEdited = true;
        this.valueChanged();
    }

    getCommentsMemoText() {
        let memoTextRequestDTO = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         lodash.get(this.record, 'modelNumberMtsn', 0),
            "businessUnit": lodash.get(this.record, 'businessUnit', '')
        };

        if (memoTextRequestDTO.mtsn != null && memoTextRequestDTO.mtsn != 0) {
            this.endUsePartModelFormViewService.getMemoText(memoTextRequestDTO).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.setCommentsElement(data.memoHtml);
                }
            });
        } else {
            this.setCommentsElement('');
        }
    }

    changeRecordTo(record) {
        this.record = lodash.cloneDeep(record);
    }

    valueChanged() {
        super.recordIsEdited();
    }

    validationCheck() {
        if (isNullOrEmpty(this.record.modelNumber)) {
            this.showWarningMessage('PLEASE_ENTER_A_END_USE_PART_MODEL_BEFORE_CONTINUING', this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params = {
            "endUsePartModel": {
                ...this.record,
                "rstatus": this.domain.newRecord ? 'A' : this.record.rstatus,
            },
            "isNew":          this.domain.newRecord,
            "businessUnit":   this.userData.businessUnit,
            "commentEdited":  this.commentEdited,
            "commentText":    this.commentEdited ? this.commentsText : '',
            "isReactivating": false
        };

        this.endUsePartModelService.saveOrUpdateRecord(params).subscribe(data => {
            if (data.message) {
                //DUPLICATE_RECORD_IN_OTHER_BU
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                this.warningMessage = this.warningMessage.replace("%1%", this.lang().END_USE_PART_MODEL);
                this.showWarningMessage(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.endUsePartModel) {
                this.updateDmWhereUsedList();
                let clonedRecord = lodash.cloneDeep(data.endUsePartModel);
                if (!params.isNew) {
                    let endUsePartModel = lodash.cloneDeep(data.endUsePartModel);
                    let index = this.domain.originalGridData.findIndex(row => lodash.isEqual(row, this.domain.currentSelectedRecord));
                    if (index != -1) {
                        this.domain.originalGridData[index] = endUsePartModel;
                    }
                    if (lodash.isEqual(this.domain.originalGridDataResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.originalGridDataResults[this.domain.currentRecordIndex] = endUsePartModel;
                    }
                    this.domain.currentSelectedRecord = endUsePartModel;
                    this.record = data.endUsePartModel;
                } else {
                    this.record = data.endUsePartModel;
                    this.domain.originalGridData.push(clonedRecord);
                    this.domain.originalGridDataResults.push(clonedRecord);
                    this.domain.currentRecordIndex = this.domain.originalGridDataResults.length - 1;
                    this.domain.currentSelectedRecord = this.domain.originalGridDataResults[this.domain.currentRecordIndex];
                }
                this.commentEdited = false;
                this.clearDomainFlags();
                this.setMemoAndAttachment();
            }
        });
    }

    formatDate(date) {
        return date ? dateToFrmtDateDetailed(date) : "";
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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

    getNewEndUsePartModelRecord() {
        return {
            "businessUnit": this.userData.businessUnit,
            "rstatus":      'A',
            "revisedBy":    '',
            "dateRevised":  ''
        };
    }

    updateDmWhereUsedList(): void {
        const currentSettings = this.commentsAttachmentBar.settings();
        this.commentsAttachSettings = {
            ...currentSettings,
            prevAttachGrp: currentSettings.attachmentGrp,
            attachmentGrp: this.record.attachmentGrp
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.commentsAttachSettings],
            this.commentsAttachmentBar.attachmentService,
            this.commentsAttachmentBar.lang()
        );
    }
}
