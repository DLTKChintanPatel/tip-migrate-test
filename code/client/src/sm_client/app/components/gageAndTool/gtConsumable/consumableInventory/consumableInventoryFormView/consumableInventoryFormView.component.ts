import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ConsumableInventoryFormViewService } from './consumableInventoryFormView.service';
import { ConsumableInventoryDomain } from '../consumableInventory.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../../baseComponent.controller';
import * as lodash from 'lodash';
import { isNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { GtInventorySaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtInventorySaveUpdateRequestDTO.model';
import { dateToFrmtDate } from '../../../../../utils/dateUtils'
import { ConsumableItemFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/consumableItemFindForm/consumableItemFindForm.component';
import { GtConsumables } from 'src/sm_client/app/common/dataservice/domain/gtConsumables.model';
import { GtConsumablesListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtConsumablesListRequestDTO.model';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { NavigationService } from '../../../../../services/navigation.service';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { Router } from '@angular/router';

@Component({
    selector: 'consumable-inventory-form-view',
    templateUrl: './consumableInventoryFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceFormViewComponent,
        TipDateFieldModule,
        TipAttachmentBarComponent,
        ConsumableItemFindFormComponent,
        DxHtmlEditorModule,
        TipAttributeDirectivesModule
    ]
})
export class ConsumableInventoryFormView extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    consumableInventoryFormViewService: ConsumableInventoryFormViewService;
    angularDataService: AngularDataService;
    domain: ConsumableInventoryDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newConsumableInventoryRecord: any;
    record: any;
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild("consumableHtmlEditor") consumableHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("consumableAttachments") consumableAttachmentsComponent: TipAttachmentBarComponent;
    @ViewChild(ConsumableItemFindFormComponent) consumableFindFormComponent: ConsumableItemFindFormComponent;

    stockRoomLocationList: any[];
    memoLoading: boolean;
    commentsText?: string;
    prevCommentsText?: string;
    commentChanged: boolean;
    consumableAttachmentSettings: TipAttachmentSettings;
    constructor(consumableInventoryFormViewService: ConsumableInventoryFormViewService, angularDataService: AngularDataService,
        consumableInventoryDomain: ConsumableInventoryDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("consumableInventoryFormView", angularDataService, navigationService, consumableInventoryDomain, tipSharedService, router);

        this.consumableInventoryFormViewService = consumableInventoryFormViewService;
        this.domain = consumableInventoryDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};

        this.setMemoAndAttachment();
    }

    ngOnInit(): void {
        super.onInit();
        this.makeStockRoomLocationListForDropDown();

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

    setMemoAndAttachment() {
        this.getConsumableCommentText();
        this.setAttachmentSettings();
    }

    openConsumableItemFindForm() {
        this.consumableFindFormComponent.showFindForm();
    }

    consumableItemFindFormClickOK(data: GtConsumables[]) {
        this.record.itemNumber = data[0].itemNumber;
        this.record.itemDesc = data[0].itemDesc;
        this.record.cost = data[0].cost;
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
            isViewOnly:          !this.canEdit(),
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

    consumableAttachmentSaveEvent(attachGrp) {
        this.record.attachmentGrp = attachGrp;
        this.codeMaintenanceFormViewComponent.valueChanged();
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

    getConsumableCommentText() {
        this.commentsText = "";
        if (this.record) {
            let params : MemoRequestDTO = {
                moduleType:   "GT",
                rStatus:      "A",
                mtsn:         this.record.commentsMtsn,
                businessUnit: this.record.businessUnit
            };
            if (!this.isNullOrEmpty(params.mtsn)) {
                this.consumableInventoryFormViewService.getMemoText(params).subscribe(data => {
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

    canEdit() {
        return (Object.keys(this.record).length > 0 && this.domain.queryData.active && !this.domain.isViewOnly());
    }

    qtyOnHandChange() {
        this.codeMaintenanceFormViewComponent.valueChanged();
        let cost = this.isNullOrEmpty(this.record.cost) ? 0 : this.record.cost;
        let qtyOnHand = this.isNullOrEmpty(this.record.qtyOnHand) ? 0 : this.record.qtyOnHand;
        let extendedCost = (parseFloat(cost) * parseFloat(qtyOnHand)).toFixed(4);
        if (parseFloat(extendedCost) > 99999999999.9999 || parseFloat(extendedCost) < -99999999999.9999) {
            this.messageDialogBoxService.show(this.lang().INVALID_NUMERIC_RANGE_MIN_MAX.replace('%1%', "-99999999999.9999").replace('%2%', "99999999999.9999"), MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus("qtyOnHand");
            });
        } else {
            this.record.extendedCost = extendedCost;
        }
    }

    async makeStockRoomLocationListForDropDown() {
        await this.getStockRoomLocationList();
        if (this.stockRoomLocationList) {
            this.stockRoomLocationList = lodash.cloneDeep(this.stockRoomLocationList).map(item => ({
                "id":   item.location,
                "name": item.location + (item.locationDesc ? (' - ' + item.locationDesc) : '')
            }))
                .sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
        } else {
            this.stockRoomLocationList = [];
        }
    }

    async getStockRoomLocationList() {
        if (!this.stockRoomLocationList) {
            let params = {
                "status":       "A",
                "businessUnit": this.userData.businessUnit,
            };
            const data = await this.consumableInventoryFormViewService.listStockRoomLocation(params).toPromise();
            if (data?.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.stockRoomLocationList = data?.gtLocationList ? data.gtLocationList : [];
            }
        } else {
            return Promise.resolve();
        }
    }

    validationCheck() {
        if (isNullOrEmpty(this.record.itemNumber)) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_CONSUMABLE_ITEM_NUM"), MESSAGE_DIALOG_BOX.OK).then( ()=> {
                this.doFocus("itemNumber");
            });
            return false;
        }
        return true;
    }

    saveData() {
        if (this.validationCheck()) {
            this.record.gtype = this.userData.gtData.gtype;
            this.record.stockRoom = this.userData.gtData.stockRoom;
            let params : GtInventorySaveUpdateRequestDTO = {
                consumableInventory: lodash.cloneDeep(this.record),
                comments:            this.commentsText,
                commentsUpdated:     this.commentChanged,
                businessUnit:        this.userData.businessUnit
            };
            params.consumableInventory.lastActivity = dateToFrmtDate(this.record.lastActivity);
            this.consumableInventoryFormViewService.saveOrUpdateConsumableInventory(params).subscribe(data => {
                if (data?.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK).then( ()=> {
                        if (data.message == "PLEASE_ENTER_CONSUMABLE_ITEM_NUM" || data.message == "DUPLICATE_CONSUMABLE_INV_EXISTS") {
                            this.doFocus("itemNumber");
                        }
                    });
                } else {
                    this.updateDmWhereUsedList();
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(data?.consumableInventory, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(data?.consumableInventory);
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
        return item.gtInventoryPk == record.gtInventoryPk;
    }

    consumableItemChange(): void {
        if (!isNullOrEmpty(this.record.itemNumber)) {
            let params : GtConsumablesListRequestDTO = {
                "itemNumber":   this.record.itemNumber,
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit
            };
    
            this.consumableInventoryFormViewService.getConsumableItemList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if(data?.consumableItemList?.length > 0) {
                        this.record.itemNumber = data.consumableItemList[0].itemNumber;
                        this.record.itemDesc = data.consumableItemList[0].itemDesc;
                        this.record.cost = data.consumableItemList[0].cost;
                    } else {
                        this.record.itemDesc = "";
                        this.record.cost = "";
                    }
                }
            });
        } else {
            this.record.itemDesc = "";
            this.record.cost = "";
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
                null, "Consumable Inventory Comments", null)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.consumableAttachmentSettings],
            this.consumableAttachmentsComponent.attachmentService,
            this.consumableAttachmentsComponent.lang()
        );
    }
}
