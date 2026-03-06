import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ConsumableItemFormViewService } from './consumableItemFormView.service';
import { ConsumableItemDomain } from '../consumableItem.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../../baseComponent.controller';
import * as lodash from 'lodash';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GtCategoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCategoryRequestDTO.model';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { ManufacturerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { GtConsumablesSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtConsumablesSaveUpdateRequestDTO.model';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@Component({
    selector: 'consumable-item-form-view',
    templateUrl: './consumableItemFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxHtmlEditorModule,
        GenericCodeMaintenanceFormViewComponent,
        TipAttachmentBarComponent,
        ManufacturerFindFormComponent,
        TipAttributeDirectivesModule
    ]
})
export class ConsumableItemFormView extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    consumableItemFormViewService: ConsumableItemFormViewService;
    angularDataService: AngularDataService;
    domain: ConsumableItemDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newConsumableItemRecord: any;
    record?: any;
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(ManufacturerFindFormComponent) manufacturerFindFormComponent: ManufacturerFindFormComponent;
    @ViewChild("consumableHtmlEditor") consumableHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("consumableAttachments") consumableAttachmentsComponent: TipAttachmentBarComponent;
    commentsText?: string;
    prevCommentsText?: string;
    commentChanged: boolean;
    memoLoading: boolean;
    assetCategoryList: any[];
    categoryList: any[];
    consumableAttachmentSettings?: TipAttachmentSettings;
    constructor(consumableItemFormViewService: ConsumableItemFormViewService, angularDataService: AngularDataService,
        consumableItemDomain: ConsumableItemDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("consumableItemFormView", angularDataService, navigationService, consumableItemDomain, tipSharedService, router);

        this.consumableItemFormViewService = consumableItemFormViewService;
        this.domain = consumableItemDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};

        this.setMemoAndAttachment();
    }

    ngOnInit(): void {
        super.onInit();
        this.makeCategoryListForDropDown();

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            this.recordChanged(this.domain.getNewRecord(this.userData));
            this.setMemoAndAttachment();
        })
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.recordChanged(this.domain.currentSelectedRecord);
            this.setMemoAndAttachment()
        })
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.SAVE_CHANGES, () => {
            TipAttachmentBarComponent.saveAttachmentBars([this.consumableAttachmentsComponent]);
        })
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            TipAttachmentBarComponent.cancelAttachmentBars([this.consumableAttachmentsComponent])
             .then(() => {
                this.setMemoAndAttachment();
             });
        })
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() : void {
        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.commentChanged = false;
        }
        this.setEditorConfig();
        this.setMemoAndAttachment();
    }

    canEdit() {
        return !(Object.keys(this.record).length > 0 && this.domain.queryData.active && !this.domain.isViewOnly());
    }

    setMemoAndAttachment() : void {
        this.getConsumableCommentText();
        this.setAttachmentSettings();
    }

    openManufacturerFindForm() : void {
        this.manufacturerFindFormComponent.showFindForm();
    }

    manufacturerFindFormClickOK(data) : void {
        let previousRecord = this.record.manufacturer;
        
        this.record.manufacturer = data[0].manufacturer ? data[0].manufacturer : undefined;
        
        if(previousRecord != this.record.manufacturer) { 
            this.codeMaintenanceFormViewComponent.valueChanged(); 
        }
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    if(!this.memoLoading) {
                        this.memoTextModified();
                    }
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.consumableHtmlEditorComponent, editorConfig);
    }

    setAttachmentSettings() {
        this.consumableAttachmentSettings = {
            isViewOnly:          this.canEdit(),
            moduleType:          "GT",
            canInsertAttachment: true,
            maxAttachmentSize:   0,
            allowProprietary:    false,
            canShowProprietary:  false,
            businessUnit:        this.userData.businessUnit,
            attachmentGrp:       this.record ? this.record.attachmentGrp : 0,
            viewingDoc:          false
        };
        this.setupAttachBars(this.consumableAttachmentSettings);
    }

    getConsumableCommentText() {
        this.commentsText = "";
        if (this.record) {
            let params : MemoRequestDTO= {
                moduleType:   "GT",
                rStatus:      "A",
                mtsn:         this.record.commentsMtsn,
                businessUnit: this.record.businessUnit
            };
            if (!this.isNullOrEmpty(params.mtsn)) {
                this.consumableItemFormViewService.getMemoText(params).subscribe(data => {
                    if (data?.message) {
                        let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.setCommentsElement(data?.memoHtml);
                        this.prevCommentsText = data?.memoHtml;
                    }
                });
            }
        } else {
            this.setCommentsElement("");
        }
    }

    setCommentsElement(memoHtml) {
        this.memoLoading = true;
        this.commentsText = memoHtml;
        setTimeout(() => {
            this.memoLoading = false;
        }, 300);
    }

    memoTextModified() {
        this.commentChanged = true;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    consumableAttachmentSaveEvent(event) : void {
        this.record.attachmentGrp = event;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    validationCheck() {
        if(this.isNullOrEmpty(this.record.itemNumber)) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_CONSUMABLE_ITEM_NUM"), MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    saveData() {
        if (this.validationCheck()) {
            let params : GtConsumablesSaveUpdateRequestDTO = {
                consumableItem:  this.record,
                comments:        this.commentsText,
                commentsUpdated: this.prevCommentsText == this.commentsText ? false : true,
                businessUnit:    this.userData.businessUnit
            };
            this.consumableItemFormViewService.saveOrUpdateConsumableItem(params).subscribe(data => {
                if (data?.message) {
                    let message = data.message;
                    this.warningMessage = this.getVariMessage(message);
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = this.warningMessage.replace("%1%", this.lang().TASK_CODE);
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateDmWhereUsedList();
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(data?.consumableItem, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(data?.consumableItem); 
                    this.domain.clearFlags();
                }
            });
        }
    }

    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item) {
        return item.gtConsumablesPk == record.gtConsumablesPk;
    }

    async makeCategoryListForDropDown() {
        await this.getAssetCategoryList();
        if (this.assetCategoryList) {
            this.categoryList = lodash.cloneDeep(this.assetCategoryList).map(item => ({
                "id":   item.category,
                "name": item.category + (item.categoryDesc ? (' - ' + item.categoryDesc) : '')
            }))
                .sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
        } else {
            this.categoryList = [];
        }
    }

    async getAssetCategoryList() {
        if (!this.assetCategoryList) {
            let params : GtCategoryRequestDTO = {
                status:       "A",
                businessUnit: this.userData.businessUnit
            };
            const data = await this.consumableItemFormViewService.listAssetCategory(params).toPromise();
            if (data?.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.assetCategoryList = data?.gtCategoryList ? data.gtCategoryList : [];
            }
        }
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
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }

    updateDmWhereUsedList(): void {
        const settings = this.consumableAttachmentsComponent.settings();
        this.consumableAttachmentSettings = {
            ...settings,
            prevAttachGrp: settings.attachmentGrp,
            attachmentGrp: this.record.attachmentGrp,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.record.itemNumber,
                null, "Consumable Item Comments", null)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.consumableAttachmentSettings],
            this.consumableAttachmentsComponent.attachmentService,
            this.consumableAttachmentsComponent.lang()
        );
    }
}
