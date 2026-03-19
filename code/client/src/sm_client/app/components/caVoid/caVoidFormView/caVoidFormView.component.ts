import { Component, Inject, ElementRef, OnDestroy, OnInit, viewChild, AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, signal } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CaVoidFormViewService } from './caVoidFormView.service';
import { CaVoidDomain } from '../caVoid.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../baseComponent.controller';
import { hideModal, showModal } from '../../../utils/htmlComponentUtils';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from '../../../../app/utils/dxUtils/dxHtmlUtils';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import * as lodash from 'lodash';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { TipQaUiSignalComponent } from '../../tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';
@Component({
    selector: 'ca-void-form-view',
    templateUrl: './caVoidFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceFormViewComponent,
    CommonModule,
    FormsModule,
    TipQaUiSignalComponent,
    TipAttachmentBarComponent,
    DxHtmlEditorModule
  ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class CaVoidFormView extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    caVoidFormViewService: CaVoidFormViewService;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newCaVoidRecord: any;
    domain: CaVoidDomain;
    record = signal<any>({});
    readOnly = signal<boolean>(false);
    criticalView = signal<TipQaUiElement[]>([]);
    commentsAttachSettings = signal<TipAttachmentSettings>(undefined);

    codeMaintenanceFormViewComponent = viewChild(GenericCodeMaintenanceFormViewComponent);
    tipQaUiComponent = viewChild(TipQaUiComponent);
    htmlEditorComponent = viewChild<DxHtmlEditorComponent>("commentsTextBox");
    voidCommentModal = viewChild<ElementRef>("voidComment");
    attachmentBarComponent = viewChild<TipAttachmentBarComponent>("attachmentsComponent");

    constructor(caVoidFormViewService: CaVoidFormViewService, angularDataService: AngularDataService,
        caVoidDomain: CaVoidDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router,
        private cdr: ChangeDetectorRef) {
        super("caVoidFormView", angularDataService, navigationService, caVoidDomain, tipSharedService, router);

        this.caVoidFormViewService = caVoidFormViewService;
        this.domain = caVoidDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record.set({});

        this.defaultUiFields();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setEditorConfig();
    }

    confirmVoid() {
        this.warningMessage = this.lang().CONFIRM_VOID_CA;
        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if(res == MESSAGE_DIALOG_BOX.YES) {
                this.getVoidAttachmentSetting();
                showModal(this.voidCommentModal()?.nativeElement);
            }
            this.cdr.markForCheck();
        });
    }

    voidCommentCancel() {
        hideModal('#voidCommentModal')
        const currentRecord = this.record();
        currentRecord.voidComment = "";
        this.record.set(currentRecord);
    }

    onVoidCommentChange(value: any) {
        const currentRecord = this.record();
        currentRecord.voidComment = value;
        this.record.set(currentRecord);
    }

    voidCommentOK() {
        hideModal('#voidCommentModal');
        this.doVoid();
    }

    doVoid() {
        // TODO: Fix hlog usage - $log.info("doVoid", this.record().voidComment);

        this.caVoidFormViewService.voidCorrectiveAction(this.record()).subscribe( data=>{
            // TODO: Fix hlog usage - $log.info("doVoid", data);
            if ( data.message ) {
                this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                if ( data.success ) {
                    this.updateDmWhereUsedList();
                    this.removeCurrentRecord();
                    if (this.domain.currentRecordIndex > -1) {
                        this.codeMaintenanceFormViewComponent()?.navToTab(CODE_MAINTENANCE_TABS.LIST);
                    } else {
                        this.codeMaintenanceFormViewComponent()?.navToTab(CODE_MAINTENANCE_TABS.QUERY);
                    }
                }
            }
            this.cdr.markForCheck();
        });
    }

    removeCurrentRecord() {
        const domain = this.domain;
        let index = domain.originalGridData.indexOf(domain.currentSelectedRecord);
        if (index >= 0) {
            domain.originalGridData.splice(index, 1);
        }
        domain.currentGridResults.splice(domain.currentRecordIndex, 1);
        if ( domain.originalGridData.length > 0 ) {
            domain.currentRecordIndex = 0;
            domain.currentSelectedRecord = domain.currentGridResults[domain.currentRecordIndex];
            this.record.set(lodash.cloneDeep(domain.currentSelectedRecord));
        } else {
            domain.currentRecordIndex = -1;
            domain.currentSelectedRecord = {};
            this.record.set({});
        }
    }

    attachmentsSaveEvent(grp) : void {
        const currentRecord = this.record();
        currentRecord.attachmentGrp = grp;
        this.record.set(currentRecord);
    }

    getVoidAttachmentSetting() {
        const settings = {
            isViewOnly:          false,
            moduleType:          "CA",
            canInsertAttachment: false,
            maxAttachmentSize:   0,
            allowProprietary:    false,
            canShowProprietary:  false,
            businessUnit:        "",
            attachmentGrp:       0,
            viewingDoc:          false
        };
        this.setupAttachBars(settings);
        this.commentsAttachSettings.set(settings);
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.htmlEditorComponent(), editorConfig);
    }

    defaultUiFields() {
        this.criticalView.set([
            {
                "id":             "canumber",
                "elementType":    "input",
                "displayLabelID": "CA_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.record(),
                "maxlength":      10,
                "bindValue":      "canumber",
                "helpdoc_key":    "CA_NUMBER"
            },
            {
                "id":             "ncNumber",
                "elementType":    "input",
                "displayLabelID": "NC_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.record(),
                "maxlength":      10,
                "bindValue":      "ncNumber",
                "helpdoc_key":    "NC_NUMBER"
            },
            {
                "id":             "caRev",
                "elementType":    "input",
                "displayLabelID": "REVISION",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.record(),
                "maxlength":      2,
                "bindValue":      "caRev",
                "helpdoc_key":    "REVISION"
            },
            {
                "id":             "caStatus",
                "elementType":    "input",
                "displayLabelID": "STATUS",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.record(),
                "maxlength":      3,
                "bindValue":      "caStatus",
                "helpdoc_key":    "CA_STATUS"
            },
            {
                "id":             "caQtyNc",
                "elementType":    "input",
                "displayLabelID": "QUANTITY_NONCONFORMING",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.record(),
                "bindValue":      "caQtyNc",
                "helpdoc_key":    "QUANTITY_NONCONFORMING"
            },
            {
                "id":             "caLotQty",
                "elementType":    "input",
                "displayLabelID": "LOT_QUANTITY",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.record(),
                "bindValue":      "caLotQty",
                "helpdoc_key":    "LOT_QUANTITY"
            },
            {
                "id":             "caQtyInsp",
                "elementType":    "input",
                "displayLabelID": "QUANTITY_INSPECTED",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.record(),
                "bindValue":      "caQtyInsp",
                "helpdoc_key":    "QUANTITY_INSPECTED"
            },
            {
                "id":             "caWhoResp",
                "elementType":    "input",
                "displayLabelID": "ASSIGNED_TO",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.record(),
                "maxlength":      10,
                "bindValue":      "caWhoResp",
                "helpdoc_key":    "ASSIGNED_TO"
            },
            {
                "id":             "workOrder",
                "elementType":    "input",
                "displayLabelID": "WORK_ORDER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.record(),
                "maxlength":      50,
                "bindValue":      "workOrder",
                "helpdoc_key":    "WORK_ORDER"
            },
            {
                "id":             "caSummary",
                "elementType":    "input",
                "displayLabelID": "SUMMARY",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.record(),
                "maxlength":      255,
                "bindValue":      "caSummary",
                "helpdoc_key":    "SUMMARY"
            },
            {
                "id":             "caPo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.record(),
                "maxlength":      20,
                "bindValue":      "caPo",
                "helpdoc_key":    "PO_NUMBER"
            },
            {
                "id":             "caLn",
                "elementType":    "input",
                "displayLabelID": "PO_LINE_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.record(),
                "bindValue":      "caLn",
                "helpdoc_key":    "PO_LINE_NUMBER"
            },
            {
                "id":             "caSupplier",
                "elementType":    "input",
                "displayLabelID": "SUPPLIER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.record(),
                "bindValue":      "caSupplier",
                "helpdoc_key":    "CA_SUPPLIER"
            },
            {
                "id":             "caSupPn",
                "elementType":    "input",
                "displayLabelID": "SUPPLIER_PART_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.record(),
                "maxlength":      50,
                "bindValue":      "caSupPn",
                "helpdoc_key":    "SUPPLIER_PART_NUMBER"
            },
            {
                "id":             "caPn",
                "elementType":    "input",
                "displayLabelID": "PART_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.record(),
                "maxlength":      50,
                "bindValue":      "caPn",
                "helpdoc_key":    "PART_NUMBER"
            },
            {
                "id":             "caDateCreat",
                "elementType":    "input",
                "displayLabelID": "DATE_CREATED",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.record(),
                "bindValue":      "caDateCreat",
                "helpdoc_key":    "DATE_CREATED"
            },
            {
                "id":             "modLinkFrom",
                "elementType":    "input",
                "displayLabelID": "LINKED_MODULE",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.record(),
                "bindValue":      "modLinkFrom",
                "helpdoc_key":    "LINKED_MODULE"
            },
            {
                "id":             "modLinkSn",
                "elementType":    "input",
                "displayLabelID": "SEQUENCE_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.record(),
                "bindValue":      "modLinkSn",
                "helpdoc_key":    "SEQUENCE_NUMBER"
            }
        ]);

        // this.standardView = [
        //     {
        //         "id":             "cntDiscrep",
        //         "elementType":    "number",
        //         "displayLabelID": "NUMBER_DISCREPANCY",
        //         "showLabel":      true,
        //         "isVisible":      true,
        //         "isReadOnly":     true,
        //         "isRequired":     false,
        //         "drawRedBorder":  false,
        //         "dataSource":    this.record,
        //         "bindValue":      "cntDiscrep"
        //     },
        //     {
        //         "id":             "cntCaCo",
        //         "elementType":    "number",
        //         "displayLabelID": "NUMBER_CAUSE_CORRECTIVE_ACTION",
        //         "showLabel":      true,
        //         "isVisible":      true,
        //         "isReadOnly":     true,
        //         "isRequired":     false,
        //         "drawRedBorder":  false,
        //         "dataSource":     this.record,
        //         "bindValue":      "cntCaCo"
        //     },
        //     {
        //         "id":             "cntClose",
        //         "elementType":    "number",
        //         "displayLabelID": "NUMBER_CLOSURE",
        //         "showLabel":      true,
        //         "isVisible":      true,
        //         "isReadOnly":     true,
        //         "isRequired":     false,
        //         "drawRedBorder":  false,
        //         "dataSource":     this.record,
        //         "bindValue":      "cntClose"
        //     }
        // ];
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup();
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
        this.record.set(record);
        this.readOnly.set(this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord()));
        this.defaultUiFields();
        this.getVoidAttachmentSetting();
    }

    updateDmWhereUsedList(): void {
        const currentSettings = this.attachmentBarComponent().settings();
        this.commentsAttachSettings.set({
            ...currentSettings,
            prevAttachGrp: currentSettings.attachmentGrp,
            attachmentGrp: this.record().attachmentGrp
        });

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.commentsAttachSettings()],
            this.attachmentBarComponent().attachmentService,
            this.attachmentBarComponent().lang()
        );
    }
}
