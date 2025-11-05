import { Component, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FmeVoidFormViewService } from './fmeVoidFormView.service';
import { FmeVoidDomain } from '../fmeVoid.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import * as lodash from 'lodash';
import { uiLayoutUtils } from '../../../../../app/utils/uiLayoutUtils';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent,removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'fme-void-form-view',
    templateUrl: './fmeVoidFormView.html',
    standalone: true,
    imports: [
    CommonModule,
    FormsModule,
    TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewComponent,
    TipQaUiComponent,
    TipAttachmentBarComponent,
    DxHtmlEditorModule,
    TipInfoDrilldownComponent
  ]
})
export class FmeVoidFormView extends BaseComponentController {
    fmeVoidFormViewService: FmeVoidFormViewService;
    angularDataService: AngularDataService;
    domain: FmeVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newFmeVoidRecord: any;
    query: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild("commentsAttachment") commentsAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("commentsHtmlEditor") commentsHtmlEditorComponent: DxHtmlEditorComponent;
    criticalView: TipQaUiElement[];
    lookUpUIElementById: any;
    commentsAttachSettings: { isViewOnly: boolean; moduleType: string; canInsertAttachment: boolean; maxAttachmentSize: number; allowProprietary: boolean; canShowProprietary: boolean; businessUnit: string; attachmentGrp: number; viewingDoc: boolean; };

    constructor(fmeVoidFormViewService: FmeVoidFormViewService, angularDataService: AngularDataService, fmeVoidDomain: FmeVoidDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("fmeVoidFormView", angularDataService, navigationService, fmeVoidDomain, tipSharedService, router);

        this.fmeVoidFormViewService = fmeVoidFormViewService;
        this.domain = fmeVoidDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.query = {};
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

    recordChanged(query: any) {
        this.query = query;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(query) && !this.domain.isNewRecord());
        this.initializeUi();
    }

    initializeUi() {
        if (this.domain) {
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
                "id":             "fmeNumber",
                "elementType":    "input",
                "displayLabelID": "FME_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      10,
                "bindValue":      "fmenumber",
                "helpdoc_key":    "FME_NUMBER"
            },
            {
                "id":             "fmeType",
                "elementType":    "input",
                "displayLabelID": "FME_TYPE",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      10,
                "bindValue":      "fmeType",
                // "helpdoc_key":    "FME_TYPE"
            },
            {
                "id":             "fmeStatus",
                "elementType":    "input",
                "displayLabelID": "FME_STATUS",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      3,
                "bindValue":      "fmeStatus",
                // "helpdoc_key":    "FME_STATUS"
            },
            {
                "id":             "fmePn",
                "elementType":    "input",
                "displayLabelID": "PART_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      50,
                "bindValue":      "fmePn",
                "helpdoc_key":    "PART_NUMBER"
            },
            {
                "id":             "fmePo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      20,
                "bindValue":      "fmePo",
                "helpdoc_key":    "PO_NUMBER"
            },
            {
                "id":             "fmeSummary",
                "elementType":    "input",
                "displayLabelID": "SUMMARY",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      255,
                "bindValue":      "fmeSummary",
                "helpdoc_key":    "SUMMARY"
            },
            {
                "id":             "fmeWhoResp",
                "elementType":    "input",
                "displayLabelID": "ASSIGNED_TO",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.query,
                "maxlength":      10,
                "bindValue":      "fmeWhoResp",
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
        let warningMessage = this.vari[0].FME_VOID_WARNING;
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
            "moduleType":          "FME",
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
        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
        if (index >= 0) {
            this.domain.originalGridData.splice(index, 1);
        }
        this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
        if ( this.domain.originalGridData.length > 0 ) {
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
        this.initializeUi();
    }

    doVoid() {
        var self = this;
        this.fmeVoidFormViewService.voidFme(this.query).subscribe( data=>{
            if ( data.message ) {
                let warningMessage = self.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if ( data.success ) {
                    this.updateDmWhereUsedList();
                    self.removeCurrentRecord();
                    if (self.domain.currentRecordIndex > -1) {
                        this.navigateToPage("fmevoidlist", null, true);
                    } else {
                        this.navigateToPage("fmevoidquery", null, true);
                    }
                }
            }
        });
    }

    navigateToPage(pageName, params, reloadPage) {
        let pagePath = 'app.fmevoid.' + pageName;
        if (reloadPage) {
            this.router.navigate([this.convertStateToRoute(pagePath)], { queryParams: { ...params, "reload": pagePath } }).then(() => window.location.reload());
        } else {
            this.router.navigate([this.convertStateToRoute(pagePath)], { queryParams: params });
        }
    }

    // getEditorConfig() {
    //     let self = this;
    //     let editorConfig = this.getDefaultHtmlEditorConfig();
    //     editorConfig.height = 350;
    //     editorConfig.readOnly = 'false';
    //     editorConfig.bindingOptions = {
    //         "value":    'vm.query.voidComment',
    //         "readOnly": 'false',
    //         "disabled": 'false'
    //     };
    //     return editorConfig;
    // }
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

    commentsAttachmentSaveEvent(grp) {
        this.query.voidAttachmentGrp = grp;
    }

    updateDmWhereUsedList(): void {
        this.commentsAttachmentBar.settings.prevAttachGrp = this.commentsAttachmentBar.settings.attachmentGrp;
        this.commentsAttachmentBar.settings.attachmentGrp = this.query.voidAttachmentGrp;
        TipAttachmentBarComponent.updateDmWhereUsedList([this.commentsAttachmentBar]);
    }
}
