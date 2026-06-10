import { Component, OnDestroy, OnInit, viewChild, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApqVoidFormService } from './apqVoidForm.service';
import { ApqVoidDomain } from '../apqVoid.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import * as lodash from 'lodash';
import { ApqVoidCommonController } from '../apqVoidCommon.controller';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipAttachmentBarComponent,TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DxCheckBoxModule, DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.types';
import { TipQaUiSignalComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';
import { ApqTypeHist } from 'src/sm_client/app/common/dataservice/domain/apqTypeHist.model';
import { ApqTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/apqTypeRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import { ApqVoidRequestDTO } from 'src/sm_client/app/common/dataservice/dto/apqVoidRequestDTO.model';

@Component({
	selector: 'apq-void-form-view',
	templateUrl: './apqVoidForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxHtmlEditorModule,
        DxCheckBoxModule,
        TipAttachmentBarComponent,
        TipQaUiSignalComponent,
        TipAttributeDirectivesModule,
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ApqVoidForm extends ApqVoidCommonController implements OnInit, OnDestroy {
    apqVoidFormService: ApqVoidFormService;
    domain: ApqVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    viewOnly: boolean;

    // Signal-based view children
    commentsAttachmentBar = viewChild.required<TipAttachmentBarComponent>("commentsAttachment");
    commentsHtmlEditorComponent = viewChild.required<DxHtmlEditorComponent>("commentsHtmlEditor");

    // Signal-based properties
    apqVoidRecord = signal<ApqVoidRequestDTO>({});
    commentsAttachSettings = signal<TipAttachmentSettings | undefined>(undefined);
    apqType = signal<ApqTypeHist | undefined>(undefined);
    dataChanged = signal<boolean>(false);

    // Computed signal that rebuilds UI elements when apqVoidRecord changes
    criticalView = computed<TipQaUiElement[]>(() => {
        const record = this.apqVoidRecord(); // Subscribe to apqVoidRecord signal
        return [
            {
                "id":             "apqNumber",
                "elementType":    "input",
                "displayLabelID": "APQ_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     record,
                "maxlength":      10,
                "bindValue":      "apqnumber",
                "helpdoc_key":    "APQ_NUMBER"
            },
            {
                "id":             "apqType",
                "elementType":    "input",
                "displayLabelID": "APQ_TYPE",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     record,
                "maxlength":      10,
                "bindValue":      "apqType",
                "helpdoc_key":    "APQ_TYPE"
            },
            {
                "id":             "apqStatus",
                "elementType":    "input",
                "displayLabelID": "APQ_STATUS",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     record,
                "maxlength":      3,
                "bindValue":      "apqStatus",
                "helpdoc_key":    "APQ_STATUS"
            },
            {
                "id":             "apqPn",
                "elementType":    "input",
                "displayLabelID": "PART_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     record,
                "maxlength":      50,
                "bindValue":      "apqPn",
                "helpdoc_key":    "PART_NUMBER"
            },
            {
                "id":             "apqPo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     record,
                "maxlength":      20,
                "bindValue":      "apqPo",
                "helpdoc_key":    "PO_NUMBER"
            },
            {
                "id":             "apqSummary",
                "elementType":    "input",
                "displayLabelID": "SUMMARY",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     record,
                "maxlength":      255,
                "bindValue":      "apqSummary",
                "helpdoc_key":    "SUMMARY"
            },
            {
                "id":             "apqWhoResp",
                "elementType":    "input",
                "displayLabelID": "ASSIGNED_TO",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     record,
                "maxlength":      10,
                "bindValue":      "apqWhoResp",
                "helpdoc_key":    "ASSIGNED_TO"
            },
            {
                "id":             "whoModified",
                "elementType":    "input",
                "displayLabelID": "REVISED_BY",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     record,
                "maxlength":      10,
                "bindValue":      "whoModified",
                "helpdoc_key":    "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":             "dateModified",
                "elementType":    "input",
                "displayLabelID": "DATE_REVISED",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     record,
                "bindValue":      "dateModified",
                "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":             "businessUnit",
                "elementType":    "input",
                "displayLabelID": "BUSINESS_UNIT",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     record,
                "maxlength":      3,
                "bindValue":      "businessUnit",
                "helpdoc_key":    "BUSINESS_UNIT"
            }
        ];
    });

    canVoid = computed(() => {
        const currentRecord = this.domain.currentSelectedRecord();
        const type = this.apqType();

        if (!currentRecord || !type) {
            return false;
        }

        switch(currentRecord.apqStatus) {
            case "NEW":
                return type.alwVdFromNew === "T";
            case "WP":
                return type.alwVdFromWp === "T";
            case "WA":
                return type.alwVdFromWa === "T";
            case "WCL":
                return type.alwVdFromWcl === "T";
            case "CLS":
                return type.alwVdFromCls === "T";
            default:
                return false;
        }
    });
    isDifferentBusinessUnit = computed(() => {
        const currentRecord = this.domain.currentSelectedRecord();
        return !!(currentRecord?.businessUnit && currentRecord.businessUnit !== this.userData?.businessUnit);
    });

    constructor(apqVoidFormService: ApqVoidFormService, apqVoidDomain: ApqVoidDomain, tipSharedService: TipSharedService, router: Router) {
        super("apqVoidForm", apqVoidDomain, tipSharedService, router);
        this.apqVoidFormService = apqVoidFormService;
        this.domain = apqVoidDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.setAccess();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
        this.initializeFormView();
        this.loadApqType();

        this.subscribeToEventQueueService(this.domain, "APQ_VOID_CHANGED", () => {
            this.changeSelectedRow();
            this.loadApqType();
        });
    }

    loadApqType(): void {
        const currentRecord = this.domain.currentSelectedRecord();
        if (!currentRecord) {
            return;
        }

        let params: ApqTypeRequestDTO = {
            type: currentRecord.apqType,
            typeRev: currentRecord.typeRev,
            businessUnit: currentRecord.businessUnit
        }

        this.apqVoidFormService.getApqTypeHist(params).subscribe(data => {
            if(data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.apqType.set(data.apqTypeHist);
            }
        });
    }


    ngAfterViewInit(): void {
        this.setMemoAndAttachment();
        this.setEditorConfig();
    }

    initializeFormView() {
        if ( this.domain ) {
            this.apqVoidRecord.set(lodash.cloneDeep(this.domain.currentSelectedRecord()));
        } else {
            this.apqVoidRecord.set({});
        }
        this.setMemoAndAttachment();
    }

    setMemoAndAttachment() {
        //this.getCommentsMemoText();
        this.getVoidAttachmentSetting();
    }

    confirmVoid() {
        this.messageDialogBoxService.show(this.getVariMessage("APQ_VOID_WARNING"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.getVoidAttachmentSetting();
                showModal('#voidCommentModal');
            }
        });
    }

    getVoidAttachmentSetting() {
        this.commentsAttachSettings.set({
            "isViewOnly":          false,
            "moduleType":          "APQ",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        });
        this.setupAttachBars(this.commentsAttachSettings());
    }

    commentsAttachmentSaveEvent(grp?: number) {
        this.apqVoidRecord.update(q => ({
            ...q,
            voidAttachmentGrp: grp
        }));
    }

    onVoidCommentChange(event: any) {
        this.apqVoidRecord.update(q => ({
            ...q,
            voidComment: event.value
        }));
    }

    voidCommentCancel() {
        TipAttachmentBarComponent.cancelAttachmentBars([this.commentsAttachmentBar()]).then(() => {
            hideModal('#voidCommentModal');
            this.apqVoidRecord.update(q => ({
                ...q,
                voidComment: ""
            }));
        })
    }

    voidCommentOK() {
        TipAttachmentBarComponent.saveAttachmentBars([this.commentsAttachmentBar()]).then(() => {
            hideModal('#voidCommentModal');
            this.doVoid();
        });
    }

    removeCurrentRecord() {
        const removedRecord = this.domain.currentSelectedRecord();
        const gridData = [...this.domain.originalGridData()];
        gridData.splice(this.domain.currentRecordIndex(), 1);
        this.domain.originalGridData.set(gridData);
        const updatedResults = this.domain.currentGridResults().filter(item => item !== removedRecord);
        this.domain.currentGridResults.set(updatedResults);

        if ( gridData.length > 0 ) {
            this.domain.currentRecordIndex.set(0);
            this.domain.currentSelectedRecord.set(gridData[0]);
            this.apqVoidRecord.set(lodash.cloneDeep(gridData[0]));
        } else {
            this.domain.currentRecordIndex.set(-1);
            this.domain.currentSelectedRecord.set(null);
            this.apqVoidRecord.set({});
        }
    }

    changeSelectedRow() {
        this.initializeFormView();
    }

    doVoid() {
        var self = this;
        this.apqVoidFormService.voidApq(this.apqVoidRecord()).subscribe( data=>{
            if ( data.message ) {
                let warningMessage = self.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if ( data.success ) {
                    this.updateDmWhereUsedList();
                    self.removeCurrentRecord();
                    if (self.domain.currentRecordIndex() > -1) {
                        this.navigateToPage("apqvoidlist", null, true);
                    } else {
                        this.navigateToPage("apqvoidquery", null, true);
                    }
                }
            }
        });
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        }
        setHtmlConfigToComponent(this.commentsHtmlEditorComponent(), editorConfig);
    }

    updateDmWhereUsedList(): void {
        const currentSettings = this.commentsAttachmentBar().settings();
        this.commentsAttachSettings.set({
            ...currentSettings,
            prevAttachGrp: currentSettings.attachmentGrp,
            attachmentGrp: this.apqVoidRecord().voidAttachmentGrp
        });

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.commentsAttachSettings()],
            this.commentsAttachmentBar().attachmentService,
            this.commentsAttachmentBar().lang()
        );
    }
}