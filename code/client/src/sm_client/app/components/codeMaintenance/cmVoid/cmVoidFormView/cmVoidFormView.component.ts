// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CmVoidFormViewService } from './cmVoidFormView.service';
import { CmVoidDomain } from '../cmVoid.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import * as lodash from 'lodash';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
    selector: 'cm-void-form-view',
    templateUrl: './cmVoidFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceFormViewComponent,
    CommonModule,
    TipQaUiComponent,
    TipAttachmentBarComponent,
    DxHtmlEditorModule
  ]
})
export class CmVoidFormView extends BaseComponentController implements OnInit, OnDestroy {
    cmVoidFormViewService: CmVoidFormViewService;
    angularDataService: AngularDataService;
    domain: CmVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newCmVoidRecord: any;
    vari: any[];
    readOnly: boolean;
    criticalView: TipQaUiElement[];
    
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild("commentsAttachment") commentsAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("commentsHtmlEditor") commentsHtmlEditorComponent: DxHtmlEditorComponent; 
    lookUpUIElementById: any;
    commentsAttachSettings: { isViewOnly: boolean; moduleType: string; canInsertAttachment: boolean; maxAttachmentSize: number; allowProprietary: boolean; canShowProprietary: boolean; businessUnit: string; attachmentGrp: number; viewingDoc: boolean; };
    query: any;
    constructor(cmVoidFormViewService: CmVoidFormViewService, angularDataService: AngularDataService, cmVoidDomain: CmVoidDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super("cmVoidFormView", angularDataService, navigationService, cmVoidDomain, tipSharedService);

        this.cmVoidFormViewService = cmVoidFormViewService;
        this.domain = cmVoidDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.query= {};
    }

    ngOnInit(): void {
        super.onInit();
        this.initializeUi();
    }

    ngAfterViewInit(): void {
        this.setMemoAndAttachment();
        this.setEditorConfig();
    }

    ngOnDestroy(): void {
        super.onDestroy();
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
        this.initializeUi();
        this.query = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }

    initializeUi() {
        // TODO: Fix hlog usage - $log.info("initializeUi domain", this.domain);
        this.changeSelectedRow();
        this.setMemoAndAttachment();
        this.defaultUiFields();
        let combinedArrayOfAllSection = [ this.criticalView ];
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView);
    }

    setMemoAndAttachment() {
        this.getVoidAttachmentSetting();
    }

    defaultUiFields () {
        this.criticalView = [
            {
                "id":             "cmNumber",
                "elementType":    "input",
                "displayLabelID": "CM_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      12,
                "bindValue":      "cmnumber",
                "helpdoc_key":    "CM_NUMBER"
            },
            {
                "id":             "cmType",
                "elementType":    "input",
                "displayLabelID": "CM_TYPE",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      4,
                "bindValue":      "cmType",
                "helpdoc_key":    "CM_TYPE"
            },
            {
                "id":             "cmStatus",
                "elementType":    "input",
                "displayLabelID": "CM_STATUS",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      3,
                "bindValue":      "cmStatus",
                "helpdoc_key":    "CM_STATUS"
            },
            {
                "id":             "cmPn",
                "elementType":    "input",
                "displayLabelID": "PART_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      50,
                "bindValue":      "cmPn",
                "helpdoc_key":    "PART_NUMBER"
            },
            {
                "id":             "cmPo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      20,
                "bindValue":      "cmPo",
                "helpdoc_key":    "PO_NUMBER"
            },
            {
                "id":             "cmSummary",
                "elementType":    "input",
                "displayLabelID": "SUMMARY",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      255,
                "bindValue":      "cmSummary",
                "helpdoc_key":    "SUMMARY"
            },
            {
                "id":             "cmWhoResp",
                "elementType":    "input",
                "displayLabelID": "ASSIGNED_TO",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      10,
                "bindValue":      "cmWhoResp",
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
                "maxlength":      8,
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
        let warningMessage = this.vari[0].WARNING_VOID_DOCUMENT;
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
            "moduleType":          "CM",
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
        this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);

        let index = this.domain.originalGridData.findIndex((obj) => {
            return obj.cmsn == this.domain.currentSelectedRecord.cmsn
                && obj.businessUnit == this.domain.currentSelectedRecord.businessUnit;
        });

        if (index > -1) {
            this.domain.originalGridData.splice(index, 1);
        }

        if ( this.domain.currentGridResults.length > 0 ) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
            this.query = lodash.cloneDeep(this.domain.currentSelectedRecord);
        } else {
            this.domain.currentRecordIndex = -1;
            this.domain.currentSelectedRecord = {};
            this.query = {};
        }
    }

    changeSelectedRow() {
        if ( this.domain ) {
            this.query = lodash.cloneDeep(this.domain.currentSelectedRecord);
        } else {
            this.query = {};
        }
    }

    doVoid() {
        let self = this;
        this.cmVoidFormViewService.voidCm(this.query).subscribe( data=>{
            if ( data.message ) {
                let msg = self.getVariMessage(data.message);
                if (data.message == "CM_TYPE_VOID_STATUS_WARN") {
                    msg = msg.replace("%1%", this.query.cmStatus);
                }

                this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if ( data.success ) {
                    this.updateDmWhereUsedList();
                    self.removeCurrentRecord();
                    if (self.domain.currentRecordIndex > -1) {
                        this.navigateToPage("cmvoidlist", null, true);
                    } else {
                        this.navigateToPage("cmvoidquery", null, true);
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

            setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
        }
    }

    navigateToPage(pageName, params, reloadPage) {
        let pagePath = 'app.cmvoid.' + pageName;
        if (reloadPage) {
            this.router.navigate([this.navigationService.getRouteForState(pagePath)], { queryParams: params, { "reload": pagePath } }).then(() => window.location.reload());
        } else {
            this.router.navigate([this.navigationService.getRouteForState(pagePath)], { queryParams: params });
        }
    }

    updateDmWhereUsedList(): void {
        this.commentsAttachmentBar.settings.prevAttachGrp = this.commentsAttachmentBar.settings.attachmentGrp;
        this.commentsAttachmentBar.settings.attachmentGrp = this.query.voidAttachmentGrp;
        TipAttachmentBarComponent.updateDmWhereUsedList([this.commentsAttachmentBar]);
    }
}

