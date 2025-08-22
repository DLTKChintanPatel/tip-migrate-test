// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { AfterViewInit, Component, ElementRef, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { NcVoidFormViewService } from './ncVoidFormView.service';
import { NcVoidDomain } from '../ncVoid.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import { hideModal, showModal } from '../../../utils/htmlComponentUtils';
import { NcTypeRequestDTO } from 'src/sm_client/app/common/common/dataservice/dto/ncTypeRequestDTO.model';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from '../../../../app/utils/dxUtils/dxHtmlUtils';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'nc-void-form-view',
    templateUrl: './ncVoidFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ],
    
})
export class NcVoidFormView extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    ncVoidFormViewService: NcVoidFormViewService;
    angularDataService: AngularDataService;
    domain: NcVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newNcVoidRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(TipQaUiComponent) tipQaUiComponent: TipQaUiComponent;
    @ViewChild("commentsTextBox") htmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("attachmentsComponent") attachmentsComponent: TipAttachmentBarComponent;
    @ViewChild("voidComment") voidCommentModal: ElementRef; 

    isVoidAllowed?: boolean = false;
    standardView?: TipQaUiElement[];
    criticalView?: TipQaUiElement[];
    commentsText?: string;
    attachmentSettings?: TipAttachmentSettings;
    constructor(ncVoidFormViewService: NcVoidFormViewService, angularDataService: AngularDataService,
        ncVoidDomain: NcVoidDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("ncVoidFormView", angularDataService, navigationService, ncVoidDomain, tipSharedService);

        this.ncVoidFormViewService = ncVoidFormViewService;
        this.domain = ncVoidDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};

        this.initialize();
    }

    async initialize() {
        if ( this.domain &&  this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.businessUnit) {
            this.record =  lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.getNcType(this.record).then((ncType)=>{
                this.isVoidAllowed = this.isVoidAllowedForNcTypeRev(this.record, ncType);
            });
        } else {
            this.record = {};
        }
        this.defaultUiFields();
    }

    async getNcType(currentVoidRecord) {
        let params : NcTypeRequestDTO = {
            typeCode:     currentVoidRecord.ncType,
            typeRev:      currentVoidRecord.ncTypeRev,
            businessUnit: currentVoidRecord.businessUnit,
        };

        let result = await this.ncVoidFormViewService.getNcType(params).toPromise();
        if ( result?.message ) {
            this.warningMessage = this.getVariMessage(result.message);
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return {};
        } else {
            let ncType = lodash.cloneDeep(result?.ncType);
            return ncType;
        }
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

    attachmentsSaveEvent(event) : void {
        this.record.attachmentGrp = event;
    }

    confirmVoid() {
        this.warningMessage = this.vari[0].CONFIRM_VOID_NC;
        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if(res == MESSAGE_DIALOG_BOX.YES) {
                showModal(this.voidCommentModal.nativeElement);
            }
        });
    }

    voidCommentOK() {
        TipAttachmentBarComponent.saveAttachmentBars([this.attachmentsComponent]).then(() => {
            hideModal(this.voidCommentModal.nativeElement);
            this.record.voidComment = this.commentsText;
            this.doVoid();
        })
    }

    voidCommentCancel() {
        TipAttachmentBarComponent.cancelAttachmentBars([this.attachmentsComponent]).then(() => {
            hideModal(this.voidCommentModal.nativeElement);
            this.record.voidComment = "";
        })
    }

    doVoid() {
        // TODO: Fix hlog usage - $log.info("doVoid", this.record.voidComment);

        this.ncVoidFormViewService.voidNonconform(this.record).subscribe( data=>{
            // TODO: Fix hlog usage - $log.info("doVoid", data);
            if ( data?.message ) {
                this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK)
            } else {
                if ( data?.success ) {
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

    isVoidAllowedForNcTypeRev(ncRecord, ncType) {
        let isVoidAllowed = false;
        let ncStatus = ncRecord.ncStatus;

        if (!(this.objectIsNullOrEmpty(ncType) || this.objectIsEmpty(ncRecord))
                && ((ncStatus == 'NEW' && ncType.alwVdFromNew == 'T')
                || (ncStatus == 'WPD' && ncType.alwVdFromPre == 'T')
                || (ncStatus == 'SPR' && ncType.alwVdFromSpr == 'T')
                || (ncStatus == 'WCA' && ncType.alwVdFromCca == 'T')
                || (ncStatus == 'WD' && ncType.alwVdFromDis == 'T')
                || (ncStatus == 'WA' && ncType.alwVdFromApp == 'T')
                || (ncStatus == 'WCL' && ncType.alwVdFromWcl == 'T')
                || (ncStatus == 'CLS' && ncType.alwVdFromCls == 'T'))) {
            isVoidAllowed = true;
        }

        return isVoidAllowed;
    }

    defaultUiFields () {
        this.criticalView = [
            {
                "id":             "ncnumber",
                "elementType":    "input",
                "displayLabelID": "NC_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.record,
                "bindValue":      "ncnumber",
                "helpdoc_key":    "NC_NUMBER"
            },
            {
                "id":             "ncRev",
                "elementType":    "input",
                "displayLabelID": "REVISION",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.record,
                "bindValue":      "ncRev",
                "helpdoc_key":    "REVISION"
            },
            {
                "id":             "ncStatus",
                "elementType":    "input",
                "displayLabelID": "NC_STATUS",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.record,
                "bindValue":      "ncStatus",
                "helpdoc_key":    "NC_STATUS"
            },
            {
                "id":             "ncQtyNc",
                "elementType":    "input",
                "displayLabelID": "QUANTITY_NONCONFORMING",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.record,
                "bindValue":      "ncQtyNc",
                "helpdoc_key":    "QUANTITY_NONCONFORMING"
            },
            {
                "id":             "ncWhoResp",
                "elementType":    "input",
                "displayLabelID": "ASSIGNED_TO",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.record,
                "bindValue":      "ncWhoResp",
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
                "dataSource": this.record,
                "bindValue":      "workOrder",
                "helpdoc_key":    "WORK_ORDER"
            },
            {
                "id":             "ncRecNum",
                "elementType":    "input",
                "displayLabelID": "RECEIVER_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.record,
                "bindValue":      "ncRecNum",
                "helpdoc_key":    "RECEIVER_NUMBER"
            },
            {
                "id":             "ncPo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.record,
                "bindValue":      "ncPo",
                "helpdoc_key":    "PO_NUMBER"
            },
            {
                "id":             "ncLn",
                "elementType":    "input",
                "displayLabelID": "PO_LINE_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.record,
                "bindValue":      "ncLn",
                "helpdoc_key":    "PO_LINE_NUMBER"
            },
            {
                "id":             "ncSupplier",
                "elementType":    "input",
                "displayLabelID": "SUPPLIER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.record,
                "bindValue":      "ncSupplier",
                "helpdoc_key":    "SUPPLIER"
            },
            {
                "id":             "ncSupPn",
                "elementType":    "input",
                "displayLabelID": "SUPPLIER_PART_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.record,
                "bindValue":      "ncSupPn",
                "helpdoc_key":    "SUPPLIER_PART_NUMBER"
            },
            {
                "id":             "ncInspector",
                "elementType":    "input",
                "displayLabelID": "AUTHOR",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.record,
                "bindValue":      "ncInspector",
                "helpdoc_key":    "AUTHOR"
            },
            {
                "id":             "ncDateCreat",
                "elementType":    "input",
                "displayLabelID": "DATE_CREATED",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.record,
                "bindValue":      "ncDateCreat",
                "helpdoc_key":    "DATE_CREATED"
            },
            {
                "id":             "ncLocation",
                "elementType":    "input",
                "displayLabelID": "LOCATION_CODE",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.record,
                "bindValue":      "ncLocation",
                "helpdoc_key":    "LOCATION_CODE"
            },
            {
                "id":             "ncFailChain",
                "elementType":    "input",
                "displayLabelID": "FAIL_CHAIN",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.record,
                "bindValue":      "ncFailChain",
                "helpdoc_key":    "FAILURE_CHAIN"
            },
            {
                "id":             "ncReferenceDoc",
                "elementType":    "input",
                "displayLabelID": "REFERENCE_DOCUMENT",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.record,
                "bindValue":      "ncReferenceDoc",
                "helpdoc_key":    "REFERENCE_DOCUMENT"
            }
        ];

        this.standardView = [
            {
                "id":             "cntLine",
                "elementType":    "number",
                "displayLabelID": "NUMBER_LINE_ITEMS",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.record,
                "bindValue":      "cntLine",
                "helpdoc_key":    "NUMBER_OF_LINE_ITEMS"
            },
            {
                "id":             "cntCause",
                "elementType":    "number",
                "displayLabelID": "NUMBER_CAUSE",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.record,
                "bindValue":      "cntCause",
                "helpdoc_key":    "NUMBER_OF_CAUSE"
            },
            {
                "id":             "cntDisp",
                "elementType":    "number",
                "displayLabelID": "NUMBER_DISPOSITION",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.record,
                "bindValue":      "cntDisp",
                "helpdoc_key":    "NUMBER_OF_DISPOSITION"
            },
            {
                "id":             "cntAppr",
                "elementType":    "number",
                "displayLabelID": "NUMBER_APPROVAL",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.record,
                "bindValue":      "cntAppr",
                "helpdoc_key":    "NUMBER_OF_APPROVALS"
            },
            {
                "id":             "cntClose",
                "elementType":    "number",
                "displayLabelID": "NUMBER_CLOSURE",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.record,
                "bindValue":      "cntClose",
                "helpdoc_key":    "NUMBER_OF_CLOSURES"
            }
        ];
    }

    setAttachmentSettings() {
        this.attachmentSettings = {
            isViewOnly:          false,
            moduleType:          "NC",
            canInsertAttachment: false,
            maxAttachmentSize:   0,
            allowProprietary:    false,
            canShowProprietary:  false,
            businessUnit:        "",
            attachmentGrp:       0,
            viewingDoc:          false
        };
        this.setupAttachBars(this.attachmentSettings);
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
        this.initialize();
        this.setAttachmentSettings();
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

    updateDmWhereUsedList(): void {
        this.attachmentsComponent.settings.prevAttachGrp = this.attachmentsComponent.settings.attachmentGrp;
        this.attachmentsComponent.settings.attachmentGrp = this.record.attachmentGrp;
        TipAttachmentBarComponent.updateDmWhereUsedList([this.attachmentsComponent]);
    }
}
