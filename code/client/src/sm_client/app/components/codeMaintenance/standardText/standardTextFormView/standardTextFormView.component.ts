import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { StandardTextFormViewService } from './standardTextFormView.service';
import { StandardTextDomain } from '../standardText.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { StandardTextUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/standardTextUpdateRequestDTO.model';
import { StandardTextCommonController } from '../standardTextCommon.controller';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import * as lodash from 'lodash';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'standard-text-form-view',
    templateUrl: './standardTextFormView.html',
    standalone: true,
    imports: [
        FormsModule,
        DxCheckBoxModule,
        DxHtmlEditorModule,
        GenericCodeMaintenanceFormViewComponent,
        TipAttachmentBarComponent,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class StandardTextFormView extends StandardTextCommonController implements OnInit, OnDestroy, AfterViewInit {
    standardTextFormViewService: StandardTextFormViewService;
    angularDataService: AngularDataService;
    domain: StandardTextDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newStandardTextRecord: any;
    record: any;
    readOnly: boolean;
    memoLoading: boolean = false;
    dmTemplateToolbarSettings: TipAttachmentSettings
    attachmentBarSettings: TipAttachmentSettings;
    toolbarAttachSettings: TipAttachmentSettings;
    attachSettings: TipAttachmentSettings;
    standardTextComments: string;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild("attachmentBar") attachmentBar: TipAttachmentBarComponent;
    @ViewChild("dmTemplateToolbar") dmTemplateToolbar: TipAttachmentBarComponent;
    @ViewChild("htmlEditor") htmlEditor: DxHtmlEditorComponent;

    constructor(standardTextFormViewService: StandardTextFormViewService, angularDataService: AngularDataService,
        standardTextDomain: StandardTextDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("standardTextFormView", angularDataService, navigationService, standardTextDomain, tipSharedService, router);

        this.standardTextFormViewService = standardTextFormViewService;
        this.domain = standardTextDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};

        this.setMemoAndAttachment();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() : void {
        this.setEditorConfig();
    }

    setMemoAndAttachment() {
        this.loadStandardTextComments();
        this.getAttachmentSettings();
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    if(!this.memoLoading) {
                        this.commentsUpdated();
                    }
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.htmlEditor, editorConfig);
    }

    commentsUpdated() {
        this.domain.standardTextUpdated = true;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    getAttachmentSettings() {
        this.dmTemplateToolbarSettings = {
            isViewOnly:          this.readOnly,
            moduleType:          "G",
            canInsertAttachment: true,
            maxAttachmentSize:   0,
            allowProprietary:    false,
            canShowProprietary:  false,
            businessUnit:        this.record.businessUnit,
            attachmentGrp:       this.record.attachmentGrpTemplate,
            viewingDoc:          false,
            useDmTemplate:       true,
            excludeDocRev:       true
        };
        this.attachmentBarSettings = {
            isViewOnly:          this.readOnly,
            moduleType:          "G",
            canInsertAttachment: true,
            maxAttachmentSize:   0,
            allowProprietary:    false,
            canShowProprietary:  false,
            businessUnit:        this.record.businessUnit,
            attachmentGrp:       this.record.attachmentGrp,
            viewingDoc:          false
        };
        this.setupAttachBars(this.dmTemplateToolbarSettings);
        this.setupAttachBars(this.attachmentBarSettings);
    }

    valueChanged(data) {
        if(data.event) {
            this.codeMaintenanceFormViewComponent.valueChanged();
        }
    }

    loadStandardTextComments() {
        let standardTextCommentsRequestDto : MemoRequestDTO = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         this.record.standardTextMtsn,
            "businessUnit": this.record.businessUnit
        };
        if (standardTextCommentsRequestDto.mtsn != null && standardTextCommentsRequestDto.mtsn != 0) {
            this.standardTextFormViewService.getMemoText( standardTextCommentsRequestDto ).subscribe( data => {
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if(data?.memoHtml !== null && data?.memoHtml !== "") {
                        this.setCommentsElement(data.memoHtml);
                    } else {
                        this.setCommentsElement("");
                    }
                }
            });
        } else {
            this.setCommentsElement("");
        }
    }

    setCommentsElement(memoHtml: string) {
        this.memoLoading = true;
        this.standardTextComments = memoHtml;
        setTimeout(() => {
            this.memoLoading = false;
        }, 300);
    }

    dmTemplateToolbarSaveEvent(attachmentGrpTemplate: number): void {
        this.record.attachmentGrpTemplate = attachmentGrpTemplate;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    saveAttachmentBar(attachmentGrp) {
        this.record.attachmentGrp = attachmentGrp;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    validationCheck() {
        if (!this.record.shortDesc) {
            let warningMessage = this.lang().DESCRIPTION_CAN_NOT_BE_NULL ? this.lang().PLEASE_ENTER_A_MACHINE_CODE_BEFORE_CONTINUING : 'DESCRIPTION_CAN_NOT_BE_NULL';
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return false
        }
        return true;
    }

    saveData() {
        if (this.validationCheck()) {
            this.convertDataForServer(this.record);
            let params : StandardTextUpdateRequestDTO = {
                standardText: {
                    ...this.record,
                },
                businessUnit: this.userData.businessUnit,
                isNew:        this.domain.newRecord,
                textUpdated:  this.domain.standardTextUpdated,
                memoText:     this.standardTextComments
            };

            this.standardTextFormViewService.updateSaveStandardText(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.standardText) {
                    this.record = lodash.cloneDeep(data.standardText);
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
                    this.convertDataForUI(this.record);
                    this.updateDmWhereUsedList();
                    this.setMemoAndAttachment();
                    this.domain.clearFlags();
                }
            });
        }
    }

    filterBy(record, item) {
        return record.gstandardTextPk == item.gstandardTextPk;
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

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.userData.businessUnit != record.businessUnit || this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
        this.setMemoAndAttachment();
    }

    updateDmWhereUsedList(): void {
        const templateSettings = this.dmTemplateToolbar.settings();
        this.toolbarAttachSettings = {
            ...templateSettings,
            prevAttachGrp: templateSettings.attachmentGrp,
            attachmentGrp: this.record.attachmentGrpTemplate
        };

        const attachSettings = this.attachmentBar.settings();
        this.attachSettings = {
            ...attachSettings,
            prevAttachGrp: attachSettings.attachmentGrp,
            attachmentGrp: this.record.attachmentGrp
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.toolbarAttachSettings, this.attachSettings],
            this.dmTemplateToolbar.attachmentService,
            this.dmTemplateToolbar.lang()
        );
    }
}
