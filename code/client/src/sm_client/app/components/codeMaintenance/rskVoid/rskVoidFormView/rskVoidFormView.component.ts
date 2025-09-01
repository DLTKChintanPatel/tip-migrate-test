// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RskVoidFormViewService } from './rskVoidFormView.service';
import { RskVoidDomain } from '../rskVoid.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { Enums, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import * as lodash from 'lodash';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
@Component({
    selector: 'rsk-void-form-view',
    templateUrl: './rskVoidFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceFormViewComponent,
    CommonModule,
    TipQaUiComponent,
    TipAttachmentBarComponent,
    DxHtmlEditorModule
  ]
})
export class RskVoidFormView extends BaseComponentController implements OnInit, OnDestroy {
    rskVoidFormViewService: RskVoidFormViewService;
    angularDataService: AngularDataService;
    domain: RskVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newRskVoidRecord: any;
    vari: any[];
    readOnly: boolean;
    @ViewChild("commentsAttachment") commentsAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("commentsHtmlEditor") commentsHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    query: any;
    criticalView: TipQaUiElement[];
    lookUpUIElementById: any;
    commentsAttachSettings: { isViewOnly: boolean; moduleType: string; canInsertAttachment: boolean; maxAttachmentSize: number; allowProprietary: boolean; canShowProprietary: boolean; businessUnit: string; attachmentGrp: number; viewingDoc: boolean; };

    constructor(rskVoidFormViewService: RskVoidFormViewService, angularDataService: AngularDataService, rskVoidDomain: RskVoidDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super("rskVoidFormView", angularDataService, navigationService, rskVoidDomain, tipSharedService);

        this.rskVoidFormViewService = rskVoidFormViewService;
        this.domain = rskVoidDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.query = {};
    }

    ngOnInit(): void {
        super.onInit();
        this.initializeUi();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setEditorConfig();
        this.setMemoAndAttachment();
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
        this.query = lodash.cloneDeep(record);
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
        this.initializeUi();
    }

    initializeUi() {
        // TODO: Fix hlog usage - $log.info("initializeUi domain", this.domain);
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
        this.getVoidAttachmentSetting();
    }

    defaultUiFields () {
        this.criticalView = [
            {
                "id":             "rskNumber",
                "elementType":    "input",
                "displayLabelID": "RSK_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      10,
                "bindValue":      "rsknumber",
                "helpdoc_key":    "RSK_NUMBER"
            },
            {
                "id":             "rskType",
                "elementType":    "input",
                "displayLabelID": "RSK_TYPE",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      10,
                "bindValue":      "rskType",
                "helpdoc_key":    "RSK_TYPE"
            },
            {
                "id":             "rskStatus",
                "elementType":    "input",
                "displayLabelID": "RSK_STATUS",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      3,
                "bindValue":      "rskStatus",
                "helpdoc_key":    "RSK_STATUS"
            },
            {
                "id":             "rskPn",
                "elementType":    "input",
                "displayLabelID": "PART_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      50,
                "bindValue":      "rskPn",
                "helpdoc_key":    "PART_NUMBER"
            },
            {
                "id":             "rskPo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      20,
                "bindValue":      "rskPo",
                "helpdoc_key":    "PO_NUMBER"
            },
            {
                "id":             "rskSummary",
                "elementType":    "input",
                "displayLabelID": "SUMMARY",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      255,
                "bindValue":      "rskSummary",
                "helpdoc_key":    "SUMMARY"
            },
            {
                "id":             "rskWhoResp",
                "elementType":    "input",
                "displayLabelID": "ASSIGNED_TO",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      10,
                "bindValue":      "rskWhoResp",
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
        this.messageDialogBoxService.show(this.getVariMessage('RSK_VOID_WARNING'), new Enums().MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == new Enums().MESSAGE_DIALOG_BOX.YES) {
                    this.getVoidAttachmentSetting();
                    showModal('#voidCommentModal');
                }
            });
    }

    getVoidAttachmentSetting() {
        this.commentsAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "RSK",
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
            this.query = lodash.cloneDeep(this.domain.originalGridData[this.domain.currentRecordIndex]);
        } else {
            this.domain.currentRecordIndex = -1;
            this.query = {};
        }
    }

    changeSelectedRow() {
        this.initializeUi();
    }

    doVoid() {
        var self = this;
        this.rskVoidFormViewService.voidRsk(this.query).subscribe( data=>{
            if ( data.message ) {
                let warningMessage = self.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                if ( data.success ) {
                    this.updateDmWhereUsedList();
                    self.removeCurrentRecord();
                    if (self.domain.currentRecordIndex > -1) {
                        this.navigateToPage("rskvoidlist", null, true);
                    } else {
                        this.navigateToPage("rskvoidquery", null, true);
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
    navigateToPage(pageName, params, reloadPage) {
        let pagePath = 'app.rskvoid.' + pageName;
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
