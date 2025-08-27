// LINT_TAG CD2777067CEFB39DED1683D78BCEFC281FE5329D57A10822AA05B520EAE4BB01
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ApqVoidFormService } from './apqVoidForm.service';
import { ApqVoidDomain } from '../apqVoid.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import * as lodash from 'lodash';
import { ApqVoidCommonController } from '../apqVoidCommon.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipAttachmentBarComponent,TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { uiLayoutUtils } from '../../../../../app/utils/uiLayoutUtils'
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import { ApqTypeHist } from 'src/sm_client/app/common/dataservice/domain/apqTypeHist.model';
import { ApqTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/apqTypeRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
	selector: 'apq-void-form-view',
	templateUrl: './apqVoidForm.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttachmentBarComponent,
        TipQaUiComponent
    ],  })

  export class ApqVoidForm extends ApqVoidCommonController implements OnInit, OnDestroy {
    apqVoidFormService: ApqVoidFormService;
    angularDataService: AngularDataService;
    domain: ApqVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    record: any;
    vari: any[];
    readOnly: boolean;
    segmentRecord: any;
    viewOnly: boolean;
    dataChanged: boolean;
    userData: any;
    query: any;
    criticalView: TipQaUiElement[];
    commentsAttachSettings?: TipAttachmentSettings;
    apqType?: ApqTypeHist;
    @ViewChild("commentsAttachment") commentsAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("commentsHtmlEditor") commentsHtmlEditorComponent: DxHtmlEditorComponent;
    lookUpUIElementById: any;
    constructor(apqVoidFormService: ApqVoidFormService, angularDataService: AngularDataService,
        apqVoidDomain: ApqVoidDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("apqVoidForm",apqVoidFormService, angularDataService, messageDialogBoxService, navigationService, apqVoidDomain, tipSharedService);
        this.apqVoidFormService = apqVoidFormService;
        this.angularDataService = angularDataService;
        this.domain = apqVoidDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.initialize();
        this.setAccess();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
        this.loadApqType();

        this.subscribeToEventQueueService(this.domain, "APQ_VOID_CHANGED", () => {
            this.changeSelectedRow();
            this.loadApqType();
        });
    }

    loadApqType(): void {
        let params: ApqTypeRequestDTO = {
            type: this.domain.currentSelectedRecord.apqType,
            typeRev: this.domain.currentSelectedRecord.typeRev,
            businessUnit: this.domain.currentSelectedRecord.businessUnit
        }

        this.apqVoidFormService.getApqTypeHist(params).subscribe(data => {
            this.apqType = data.apqTypeHist;
        });
    }

    canVoidApq(): boolean {
        switch(this.domain.currentSelectedRecord.apqStatus) {
            case "NEW":
                return this.apqType?.alwVdFromNew === "T";
            case "WP":
                return this.apqType?.alwVdFromWp === "T";
            case "WA":
                return this.apqType?.alwVdFromWa === "T";
            case "WCL":
                return this.apqType?.alwVdFromWcl === "T";
            case "CLS":
                return this.apqType?.alwVdFromCls === "T";
            default:
                return false;
        }
    }

    ngAfterViewInit(): void {
        this.setMemoAndAttachment();
        this.setEditorConfig();
    }

    initialize() {
        // TODO: Fix hlog usage - $log.info("initialize domain", this.domain);
        if ( this.domain ) {
            this.query = lodash.cloneDeep(this.domain.currentSelectedRecord);
        } else {
            this.query = {};
        }
        this.setMemoAndAttachment();
        this.defaultUiFields();
        let combinedArrayOfAllSection = [ this.criticalView ];
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView);
    }

    setMemoAndAttachment() {
        //this.getCommentsMemoText();
        this.getVoidAttachmentSetting();
    }

    defaultUiFields () {
        this.criticalView = [
            {
                "id":             "apqNumber",
                "elementType":    "input",
                "displayLabelID": "APQ_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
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
                "dataSource": this.query,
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
                "dataSource": this.query,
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
                "dataSource": this.query,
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
                "dataSource": this.query,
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
                "dataSource": this.query,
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
                "dataSource": this.query,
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
                "dataSource": this.query,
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
                "dataSource": this.query,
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
                "dataSource": this.query,
                "maxlength":      3,
                "bindValue":      "businessUnit",
                "helpdoc_key":    "BUSINESS_UNIT"
            }
        ];
    }

    confirmVoid() {
        let warningMessage = this.vari[0].APQ_VOID_WARNING;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.getVoidAttachmentSetting();
                    showModal('#voidCommentModal');
                }
            });
    }

    getVoidAttachmentSetting() {
        this.commentsAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "APQ",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.commentsAttachSettings);
    }

    commentsAttachmentSaveEvent(grp) {
        this.query.voidAttachmentGrp = grp;
    }

    voidCommentCancel() {
        TipAttachmentBarComponent.cancelAttachmentBars([this.commentsAttachmentBar])
            .then(() => {
                hideModal('#voidCommentModal');
                this.query.voidComment = "";
            })
    }

    voidCommentOK() {
        TipAttachmentBarComponent.saveAttachmentBars([this.commentsAttachmentBar])
            .then(() => {
                hideModal('#voidCommentModal');
                this.doVoid();
            });
    }

    removeCurrentRecord() {
        this.domain.originalGridData.splice(this.domain.currentRecordIndex, 1);
        if ( this.domain.originalGridData.length > 0 ) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
            this.query = lodash.cloneDeep(this.domain.currentSelectedRecord);
        } else {
            this.domain.currentRecordIndex = -1;
            this.domain.currentSelectedRecord = {};
            this.query = {};
        }
    }

    changeSelectedRow() {
        this.initialize();
    }

    doVoid() {
        var self = this;
        this.apqVoidFormService.voidApq(this.query).subscribe( data=>{
            if ( data.message ) {
                let warningMessage = self.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if ( data.success ) {
                    this.updateDmWhereUsedList();
                    self.removeCurrentRecord();
                    if (self.domain.currentRecordIndex > -1) {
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
            // quillInstane.on('text-change', (delta, oldDelta, source) => {
            //     if (source == 'user') {
            //         if (!this.memoLoading) {
            //             this.commentsUpdated();
            //         }
            //     }
            // });
            removeFontOnPasteFromHtml(quillInstane);
        }
        setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
    }

    updateDmWhereUsedList(): void {
        this.commentsAttachmentBar.settings.prevAttachGrp = this.commentsAttachmentBar.settings.attachmentGrp;
        this.commentsAttachmentBar.settings.attachmentGrp = this.record.attachmentGrp;
        TipAttachmentBarComponent.updateDmWhereUsedList([this.commentsAttachmentBar]);
    }

    // getEditorConfig() {
    //     let self = this;
    //     let editorConfig = this.getDefaultHtmlEditorConfig();
    //     editorConfig.height = 350;
    //     editorConfig.readOnly = 'false';
    //     editorConfig.bindingOptions = {
    //         "value":    'query.voidComment',
    //         "readOnly": 'false',
    //         "disabled": 'false'
    //     };
    //     return editorConfig;
    // }
}// Missing CommonModule export
