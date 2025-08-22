import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { StandardClosureFormViewService } from './standardClosureFormView.service';
import { StandardClosureDomain } from '../standardClosure.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController, { StateTransitionInfo } from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import * as lodash from 'lodash';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { GStandardClosure } from 'src/sm_client/app/common/dataservice/domain/gStandardClosure.model';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
@Component({
    selector: 'standard-closure-form-view',
    templateUrl: './standardClosureFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceFormViewComponent,
    FormsModule,
    CommonModule,
    CodeMaintenanceFormViewComponent,
    TipAttachmentBarComponent,
    DxHtmlEditorModule
  ]
})
export class StandardClosureFormView extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    angularDataService: AngularDataService;
    domain: StandardClosureDomain;
    navigationService: NavigationService;
    record: GStandardClosure;
    vari: any[];
    readOnly: boolean;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild("commentsAttachment") commentsAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("toolbarAttachment") toolbarAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("commentsHtmlEditor") commentsHtmlEditorComponent: DxHtmlEditorComponent;
    memoText: string;
    prevMemoText: string;
    memoLoading: boolean;
    commentsAttachSettings: TipAttachmentSettings;
    toolbarAttachSettings: TipAttachmentSettings;
    commentChanged: boolean;
    memoTextEdited: boolean;

    constructor(private standardClosureFormViewService: StandardClosureFormViewService, angularDataService: AngularDataService,
        standardClosureDomain: StandardClosureDomain, private messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("standardClosureFormView", angularDataService, navigationService, standardClosureDomain, tipSharedService)

        this.domain = standardClosureDomain;
        this.angularDataService = angularDataService;
        this.record = this.domain.getNewRecord(this.userData);
        
        this.memoText = "";
        this.prevMemoText = "";

        this.setMemoAndAttachment();
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            this.changeRecordTo(this.domain.getNewRecord(this.userData));
            this.createNewComment();
            this.setMemoAndAttachment();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
            this.setMemoAndAttachment();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.SAVE_CHANGES, () => {
            if (!this.validationCheck()){
                TipAttachmentBarComponent.saveAttachmentBars([this.commentsAttachmentBar, this.toolbarAttachmentBar])
                    .then(() => {
                        this.saveData();
                    });
            }
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            TipAttachmentBarComponent.cancelAttachmentBars([this.commentsAttachmentBar, this.toolbarAttachmentBar])
                .then(() => {
                    this.changeRecordTo(this.domain.getCurrentSelectedRecord());
                    this.setMemoAndAttachment();
                });
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.commentChanged = false;
        }
        this.setEditorConfig();
        this.setMemoAndAttachment();
    }

    changeRecordTo(record: GStandardClosure) {
        this.record = record ? lodash.cloneDeep(record) : {};
        this.recordChanged(this.record);
    }

    setMemoAndAttachment() : void {
        this.getMemo();
        this.getAttachmentSettings();
    }

    getAttachmentSettings() {
        this.commentsAttachSettings = {
            isViewOnly:          this.readOnly || this.domain.currentSelectedRecord?.RStatus == 'I' || this.record.businessUnit != this.userData.businessUnit,
            moduleType:          "NC",
            canInsertAttachment: true,
            maxAttachmentSize:   0,
            allowProprietary:    false,
            canShowProprietary:  true,
            businessUnit:        lodash.get(this.record, 'businessUnit', ''),
            attachmentGrp:       lodash.get(this.record, 'attachmentGrp', 0),
            viewingDoc:          false
        };
        this.toolbarAttachSettings = {
            isViewOnly:          this.readOnly || this.domain.currentSelectedRecord?.RStatus == 'I' || this.record.businessUnit != this.userData.businessUnit,
            moduleType:          "NC",
            canInsertAttachment: true,
            maxAttachmentSize:   0,
            allowProprietary:    false,
            canShowProprietary:  true,
            businessUnit:        lodash.get(this.record, 'businessUnit', ''),
            attachmentGrp:       lodash.get(this.record, 'attachmentGrpTemplate', 0),
            viewingDoc:          false,
            useDmTemplate:       true,
            excludeDocRev:       true
        };
        this.setupAttachBars(this.commentsAttachSettings);
        this.setupAttachBars(this.toolbarAttachSettings);
    }

    createNewComment() : void {
        this.memoText = "";
        this.memoTextEdited = false;
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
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

    commentsAttachmentSaveEvent(event) {
        this.record.attachmentGrp = event;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    toolbarAttachmentSaveEvent(event) {
        this.record.attachmentGrpTemplate = event;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    validationCheck() {
        if (!this.record.shortDesc || !this.record.shortDesc.trim()) {
            this.messageDialogBoxService.show(this.vari[0].ENTER_STANDARD_CLOSURE_DESCRIPTION, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus('shortDesc');
            });
            return true;
        }
        return false;
    }

    saveData() {
        let params = {
            "isNew":         this.domain.newRecord,
            "closureRecord": this.record,
            "memoText":      this.memoText,
            "textUpdated":   this.prevMemoText == this.memoText ? false : true,
            "businessUnit":  this.userData.businessUnit
        };

        this.standardClosureFormViewService.saveUpdateStandardClosure(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('saveUpdateStandardClosure: ', data);
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    warningMessage = warningMessage.replace("%1%", this.vari[0].STANDARD_CLOSURE);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateDmWhereUsedList();
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(data.closureRecord, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(data.closureRecord);
                    this.domain.clearFlags();
                }
            });
    }

    getMemo() {
        this.memoTextEdited = false;
        if (this.record.standCloseMtsn && this.record.standCloseMtsn > 0) {
            let params: MemoRequestDTO = {
                "rStatus":      "A",
                "mtsn":         this.record.standCloseMtsn,
                "moduleType":   "NC",
                "businessUnit": this.record.businessUnit
            };
            this.standardClosureFormViewService.getMemo( params )
                .subscribe( data => {
                    if ( data.message ) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.setCommentsElement(data?.memoHtml);
                        this.prevMemoText = data?.memoHtml;
                    }
                } );
        } else {
            this.setCommentsElement("");
        }
    }

    setCommentsElement(memoHtml) {
        this.memoLoading = true;
        this.memoText = memoHtml;
        setTimeout(() => {
            this.memoLoading = false;
        }, 300);
    }
    
    filterBy(record: GStandardClosure, item: GStandardClosure) {
        return item.shortDesc == record.shortDesc;
    }

    cleanup(eventType: string, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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

    recordChanged(record: GStandardClosure) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }

    updateDmWhereUsedList(): void {
        this.commentsAttachmentBar.settings.prevAttachGrp = this.commentsAttachmentBar.settings.attachmentGrp;
        this.commentsAttachmentBar.settings.attachmentGrp = this.record.attachmentGrp;
        this.toolbarAttachmentBar.settings.prevAttachGrp = this.toolbarAttachmentBar.settings.attachmentGrp;
        this.toolbarAttachmentBar.settings.attachmentGrp = this.record.attachmentGrpTemplate;
        this.commentsAttachmentBar.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(this.record.shortDesc, null, 
            null, "Closure Comments", null);
        this.toolbarAttachmentBar.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(this.record.shortDesc, null, 
            null, "DM Template Toolbar", null);
        TipAttachmentBarComponent.updateDmWhereUsedList([this.commentsAttachmentBar, this.toolbarAttachmentBar]);
    }
}
