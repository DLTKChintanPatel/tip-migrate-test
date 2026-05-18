import { Component, Inject, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AuditObjectiveCommentsFormViewService } from './auditObjectiveCommentsFormView.service';
import { AuditObjectiveCommentsDomain } from '../auditObjectiveComments.domain';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular'; 
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { dateToFrmtDateDetailedWithoutAmPm, dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import * as lodash from 'lodash';
import { AmObjectiveCommentSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amObjectiveCommentSaveRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'audit-objective-comments-form-view',
    templateUrl: './auditObjectiveCommentsFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceFormViewComponent,
    FormsModule,
    CommonModule,
    TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    TipDateFieldComponent,
    DxHtmlEditorModule
  ]
})
export class AuditObjectiveCommentsFormView extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    auditObjectiveCommentsFormViewService: AuditObjectiveCommentsFormViewService;
    angularDataService: AngularDataService;
    domain: AuditObjectiveCommentsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newAuditObjectiveCommentsRecord: any;
    record: any;
    readOnly: boolean;
    memoLoading: boolean;
    commentChanged: boolean;  
    memoText: string;

    @ViewChild("commentsHtmlEditor") commentsHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(auditObjectiveCommentsFormViewService: AuditObjectiveCommentsFormViewService, angularDataService: AngularDataService,
        auditObjectiveCommentsDomain: AuditObjectiveCommentsDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("auditObjectiveCommentsFormView", angularDataService, navigationService, auditObjectiveCommentsDomain, tipSharedService, router);

        this.auditObjectiveCommentsFormViewService = auditObjectiveCommentsFormViewService;
        this.domain = auditObjectiveCommentsDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            this.getCommentsMemoText();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            this.createNewComment();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.commentChanged = false;
            this.getCommentsMemoText();
        }
        this.setEditorConfig()
    }

    validationCheck() {
        let result = true;
        if (this.record ) {
            let rec = this.record;
            if ((rec.businessUnit && rec.businessUnit != this.userData.businessUnit) || !rec.shortDesc) {
                // let warningMessage = this.lang().PLEASE_ENTER_A_DESCRIPTION_BEFORE_CONTINUING;
                // this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                this.messageDialogBoxService.show(this.lang().PLEASE_ENTER_A_DESCRIPTION_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    $('#DescriptionID').focus();
                });
                result = false;
            }
        } else {
            result = false;
        }
        return result;
    }

    getCommentsMemoText() {
        let memoTextRequestDTO = {
            "moduleType":   "AM",
            "rStatus":      "A",
            "mtsn":         lodash.get(this.record, 'objCommentMtsn', 0),
            "businessUnit": lodash.get(this.record, 'businessUnit', '')
        };

        if (memoTextRequestDTO.mtsn != null && memoTextRequestDTO.mtsn != 0) {
            this.auditObjectiveCommentsFormViewService.getMemoText(memoTextRequestDTO).subscribe(data => {
                if (data?.message) {
                     let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.setCommentsElement(data?.memoHtml);
                }
            });
        } else {
            this.setCommentsElement('');
        }
    }

    setCommentsElement(memoHtml) {
        this.memoLoading = true;
        this.record.memoText = memoHtml;
        // The [(value)] two-way binding does not reliably push the new HTML into the underlying Quill
        // instance when memoText lands asynchronously (HTTP response) after the editor has already
        // initialized — the model holds the value but the editor's DOM stays empty until a user click
        // forces a re-render. Setting it directly on the dxHtmlEditor instance forces the editor to
        // render the loaded value immediately. Guard for instance because this can also be called
        // synchronously from ngAfterViewInit before the editor is fully ready (newRecord path).
        if (this.commentsHtmlEditorComponent?.instance) {
            this.commentsHtmlEditorComponent.instance.option('value', memoHtml || '');
        }
        setTimeout(() => {
            this.memoLoading = false;
        }, 300);
    }

    saveData() {
        if (this.validationCheck()) {
            let params: AmObjectiveCommentSaveRequestDTO = {
                "shortDesc": this.record.shortDesc,
                "uniquesn": this.record.uniquesn,
                "objCommentMtsn": this.record.objCommentMtsn,
                "rStatus": this.domain.newRecord ? 'A' : this.record.rStatus,
                "amObjCommentsPk": this.record.amObjCommentsPk,
                "businessUnit": this.userData.businessUnit,
                "dateModified": dateToFrmtDateDetailedWithoutAmPm(this.record.dateModified, true),
                "whoModified": this.record.whoModified,
                "commentChanged": this.commentChanged,
                "memoText": this.commentChanged ? this.record.memoText : "",
                "reactivate": false
            }
            this.auditObjectiveCommentsFormViewService.saveObjComment(params).subscribe(data => {
                // TODO: Fix hlog usage - $log.info("saveObjComment result: ", data);
                if (data?.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    warningMessage = warningMessage.replace("%1%", this.lang().AUDIT_OBJECTIVE_COMMENTS);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateRecordInGrid(data?.objectiveComment);
                    this.domain.clearFlags();
                }
            });
        }
    }

    updateRecordInGrid(amPfCodeRecord: any) {
        this.domain.setCurrentSelectedRecord(amPfCodeRecord);
        
        let originalGridData = this.domain.getOriginalGridData();
        let index = originalGridData.findIndex(item => item.amObjCommentsPk == amPfCodeRecord.amObjCommentsPk);
        if (index != -1) {
            originalGridData[index] = amPfCodeRecord;
        } else {
            originalGridData.push(amPfCodeRecord);
        }
        this.domain.setOriginalGridData(originalGridData);

        let currentGridResults = this.domain.getCurrentGridResults();
        index = currentGridResults.findIndex(item => item.amObjCommentsPk == amPfCodeRecord.amObjCommentsPk);
        if (index != -1) {
            currentGridResults[index] = amPfCodeRecord;
        } else {
            currentGridResults.push(amPfCodeRecord);
        }
        this.domain.setCurrentGridResults(currentGridResults);
    }

    isMemoTextReadOnly() {
        return this.domain.isViewOnly() ||
        (this.domain.newRecord == false &&
            (objectIsEmpty(this.domain.currentSelectedRecord) ||
                this.domain.currentSelectedRecord.rStatus != 'A' ||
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

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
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

    createNewComment () {
        this.record.memoText = "";
    }

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
        if (!this.domain.newRecord) {
            this.getCommentsMemoText();
        }
    }
}
