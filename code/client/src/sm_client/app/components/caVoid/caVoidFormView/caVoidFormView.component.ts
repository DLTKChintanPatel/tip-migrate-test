// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, ElementRef, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/common/dataservice/angularDataService.service';
import { CaVoidFormViewService } from './caVoidFormView.service';
import { CaVoidDomain } from '../caVoid.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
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
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'ca-void-form-view',
    templateUrl: './caVoidFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ],
    
})
export class CaVoidFormView extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    caVoidFormViewService: CaVoidFormViewService;
    angularDataService: AngularDataService;
    domain: CaVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newCaVoidRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;
    criticalView?: TipQaUiElement[];
    commentsAttachSettings?: TipAttachmentSettings;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(TipQaUiComponent) tipQaUiComponent: TipQaUiComponent;
    @ViewChild("commentsTextBox") htmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("voidComment") voidCommentModal: ElementRef; 
    @ViewChild("attachmentsComponent") attachmentBarComponent: TipAttachmentBarComponent;

    constructor(caVoidFormViewService: CaVoidFormViewService, angularDataService: AngularDataService,
        caVoidDomain: CaVoidDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("caVoidFormView", angularDataService, navigationService, caVoidDomain, tipSharedService);

        this.caVoidFormViewService = caVoidFormViewService;
        this.domain = caVoidDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};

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
        this.warningMessage = this.vari[0].CONFIRM_VOID_CA;
        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if(res == MESSAGE_DIALOG_BOX.YES) {
                this.getVoidAttachmentSetting();
                showModal(this.voidCommentModal.nativeElement);
            }
        });
    }

    voidCommentCancel() {
        hideModal('#voidCommentModal')
        this.record.voidComment = "";
    }

    voidCommentOK() {
        hideModal('#voidCommentModal');
        this.doVoid();
    }

    doVoid() {
        // TODO: Fix hlog usage - $log.info("doVoid", this.record.voidComment);

        this.caVoidFormViewService.voidCorrectiveAction(this.record).subscribe( data=>{
            // TODO: Fix hlog usage - $log.info("doVoid", data);
            if ( data.message ) {
                this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                if ( data.success ) {
                    this.updateDmWhereUsedList();
                    this.removeCurrentRecord();
                    if (this.domain.currentRecordIndex > -1) {
                        this.codeMaintenanceFormViewComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                    } else {
                        this.codeMaintenanceFormViewComponent.navToTab(CODE_MAINTENANCE_TABS.QUERY);
                    }
                }
            }
        });
    }

    removeCurrentRecord() {
        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
        if (index >= 0) {
            this.domain.originalGridData.splice(index, 1);
        }
        this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
        if ( this.domain.originalGridData.length > 0 ) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        } else {
            this.domain.currentRecordIndex = -1;
            this.domain.currentSelectedRecord = {};
            this.record = {};
        }
    }

    attachmentsSaveEvent(grp) : void {
        this.record.attachmentGrp = grp;
    }

    getVoidAttachmentSetting() {
        this.commentsAttachSettings = {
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
        this.setupAttachBars(this.commentsAttachSettings);
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.htmlEditorComponent, editorConfig);
    }

    defaultUiFields() {
        this.criticalView = [
            {
                "id":             "canumber",
                "elementType":    "input",
                "displayLabelID": "CA_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.record,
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
                "dataSource":     this.record,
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
                "dataSource":     this.record,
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
                "dataSource":     this.record,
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
                "dataSource":     this.record,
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
                "dataSource":     this.record,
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
                "dataSource":     this.record,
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
                "dataSource":     this.record,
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
                "dataSource":     this.record,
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
                "dataSource":     this.record,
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
                "dataSource":     this.record,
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
                "dataSource":     this.record,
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
                "dataSource":     this.record,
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
                "dataSource":     this.record,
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
                "dataSource":     this.record,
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
                "dataSource":     this.record,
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
                "dataSource":     this.record,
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
                "dataSource":     this.record,
                "bindValue":      "modLinkSn",
                "helpdoc_key":    "SEQUENCE_NUMBER"
            }
        ];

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

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
        this.defaultUiFields();
        this.getVoidAttachmentSetting();
    }

    updateDmWhereUsedList(): void {
        this.attachmentBarComponent.settings.prevAttachGrp = this.attachmentBarComponent.settings.attachmentGrp;
        this.attachmentBarComponent.settings.attachmentGrp = this.record.attachmentGrp;
        TipAttachmentBarComponent.updateDmWhereUsedList([this.attachmentBarComponent]);
    }
}
