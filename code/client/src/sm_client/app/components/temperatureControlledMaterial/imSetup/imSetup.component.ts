'use strict';
import {Component, OnDestroy, OnInit, viewChild, signal, ChangeDetectorRef, ChangeDetectionStrategy} from '@angular/core';
import { Router } from '@angular/router';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ImSetupService} from './imSetup.service';
import {ImSetupDomain} from './imSetup.domain';
import {ImSetupCommonController} from "./imSetupCommon.controller";
import * as lodash from 'lodash';
import {SaveImSetupRequestDTO} from "src/sm_client/app/common/dataservice/dto/saveImSetupRequestDTO.model";
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DownloadModuleTypeSettingsComponent } from '../../downloadModuleTypeSettings/downloadModuleTypeSettings.component';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { CommonModule } from '@angular/common';
@Component({
    selector: 'imsetup',
    templateUrl: './imSetup.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        GenericCodeMaintenanceTabsComponent,
        CommonModule,
        DownloadModuleTypeSettingsComponent
    ],
})
export class ImSetup extends ImSetupCommonController implements OnInit, OnDestroy {
    imSetupService: ImSetupService;
    domain: ImSetupDomain;
    tipSharedService: TipSharedService;
    validStockRoomTypeCombination = signal<boolean>(true);

    downloadModuleTypeSettingsComponent = viewChild<DownloadModuleTypeSettingsComponent>(DownloadModuleTypeSettingsComponent);

    constructor(imSetupService: ImSetupService, imSetupDomain: ImSetupDomain,
                tipSharedService: TipSharedService, protected router: Router, private cdr: ChangeDetectorRef) {
        super("imSetup", imSetupDomain, tipSharedService, router);

        this.domain = imSetupDomain;
        this.userData = this.angularDataService.getUser().getUserData();
        this.imSetupService = imSetupService;
        this.tipSharedService = tipSharedService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    updateField() {
        this.domain.recordEdited = true;
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    allowPrev() {
        return this.domain.currentGridResults && !this.domain.recordEdited && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return this.domain.currentGridResults && !this.domain.recordEdited && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1;
    }

    canAdd() {
        return !this.domain.viewOnly && !this.domain.recordEdited;
    }

    canSaveOrCancel() {
        return !this.domain.viewOnly && this.domain.recordEdited;
    }

    createNewImSetup() {
        let maxRevision = this.domain.originalGridData[0] ? this.domain.originalGridData[0].revision : 0;
        this.domain.lastSelectedRecord = this.domain.currentSelectedRecord;
        this.domain.previousExcludedLocationGridData = this.domain.excludedLocationGridData.slice();
        if (maxRevision > 0 && this.domain.currentSelectedRecord.revision < maxRevision) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('SELECTING_A_PREVIOUS_REVISION_WILL_REVERT_ALL_PARAMETERS_TO_MATCH_THE_SETTING_OF_THE_HIGHLIGHTED_EARLIER_REVISION_DO_YOU_WISH_TO_CONTINUE'), this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(res => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        this.domain.currentSelectedRecord.revision = maxRevision + 1;
                        this.cdr.markForCheck();
                        this.startNewSetup();
                    }
                });
        } else if (maxRevision == 0) {
            this.domain.currentSelectedRecord = this.getDefaultSetup();
            this.domain.currentSelectedRecord.businessUnit = this.userData.businessUnit;
            this.domain.currentSelectedRecord.commentsMtsn = 0;
            this.domain.currentSelectedRecord.commentsAttachmentGrp = 0;
            this.domain.currentSelectedRecord.revision = maxRevision + 1;
            this.domain.isRevisionNew = true;
            this.cdr.markForCheck();
            this.startNewSetup();
        } else {
            this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.domain.currentSelectedRecord.revision = maxRevision + 1;
            this.domain.isRevisionNew = true;
            this.cdr.markForCheck();
            this.startNewSetup();
        }
    }

    getDefaultSetup() {
        return {
            "toolNumValidate": 'N',
            "locateCodeValidate": 'N',
            "reqToolNum": "T",
            "allowShelfLifeExpirationEntry": "F",
            "autoGenLabel": 'F',
            "matlAllocProjectValidate": "T",
            "defaultTotalQtyToAllocate": "L"
        };
    }

    startNewSetup() {
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.updateIsFieldReadOnlySignal();
        this.cdr.detectChanges();

        // Dispatch event to notify child components of state change
        // This is critical when already on the activation tab (router won't reload component)
        this.domain.dispatchEvent('IM_REVISION_HISTORY_RECORD_CHANGED');

        // Ensure domain state is fully set before navigating
        // This gives child components the correct state when they initialize
        setTimeout(() => {
            this.navToTab("activation");
        }, 0);
    }

    cancelChanges() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.currentSelectedRecord = this.domain.lastSelectedRecord;
            this.domain.excludedLocationGridData = this.domain.previousExcludedLocationGridData.slice();
            this.domain.isAddingNewLocateCode = false;
            this.domain.newRecord = false;
            this.domain.recordEdited = false;
            this.domain.actualCommentsText = "";
            this.domain.commentsTextUpdated = false;
            this.updateIsFieldReadOnlySignal();
            this.domain.dispatchEvent('IM_REVISION_HISTORY_RECORD_CHANGED');
            this.cdr.markForCheck();
        });
    }

    isNullOrEmpty(data) {
        return data == null || data == '' || data == undefined;
    }

    setFocusForAssetNumberOrStockRoomComb() {
        if (this.isNullOrEmpty(this.domain.currentSelectedRecord.gtype)) {
            $("#gtypeTcm").focus();
        }
        if (this.isNullOrEmpty(this.domain.currentSelectedRecord.stockRoom)) {
            $("#stockRoomTcm").focus();
        }
    }

    validateStockRoomTypeCombination() {
        return !((this.isNullOrEmpty(this.domain.currentSelectedRecord.gtype) && !this.isNullOrEmpty(this.domain.currentSelectedRecord.stockRoom)) ||
            (!this.isNullOrEmpty(this.domain.currentSelectedRecord.gtype) && this.isNullOrEmpty(this.domain.currentSelectedRecord.stockRoom)));
    }

    noNeedStockRoomTypeValidation() {
        return this.isNullOrEmpty(this.domain.currentSelectedRecord.gtype) &&
            this.isNullOrEmpty(this.domain.currentSelectedRecord.stockRoom);
    }

    validateCombination() {
        return new Promise((resolve, reject) => {
            this.validStockRoomTypeCombination.set(this.validateStockRoomTypeCombination());
            if (this.validStockRoomTypeCombination() == false || this.noNeedStockRoomTypeValidation()) {
                resolve(true);
            } else {
                let params: any = {
                    "businessUnit": this.userData.businessUnit,
                    "gtype": this.domain.currentSelectedRecord.gtype,
                };
                this.tipSharedService.angularDataService.getGTTypeList(params)
                    .subscribe((data) => {
                        if (!data.gtTypeList || !data.gtTypeList.length) {
                            this.validStockRoomTypeCombination.set(false);
                            this.cdr.markForCheck();
                            resolve(true);
                        } else {
                            params.stockRoom = this.domain.currentSelectedRecord.stockRoom;
                            this.tipSharedService.angularDataService.listStockRoom(params)
                                .subscribe((dataStockRoom) => {
                                    if (!dataStockRoom.gtStockRoomList || !dataStockRoom.gtStockRoomList.length) {
                                        this.validStockRoomTypeCombination.set(false);
                                        this.cdr.markForCheck();
                                        resolve(true);
                                    } else {
                                        resolve(true);
                                    }
                                });
                        }
                    });
            }
        });
    }

    saveChanges() {
        this.validateCombination().then(() => {
            if (!this.validStockRoomTypeCombination()) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLS_ENTER_A_VALID_ASSET_TYPE_STOCK_ROOM_COMBINATION"),
                    this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.setFocusForAssetNumberOrStockRoomComb();
                });
            } else {
                TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                    let locationCodeList = this.domain.excludedLocationGridData.map((element) => {
                        return element.locateCode;
                    });
                    let params: SaveImSetupRequestDTO = {
                        "businessUnit": this.userData.businessUnit,
                        "imSetup": {
                            ...this.domain.currentSelectedRecord,
                            "reqToolNum": this.domain.currentSelectedRecord.reqToolNum,
                            "allowShelfLifeExpirationEntry": this.domain.currentSelectedRecord.allowShelfLifeExpirationEntry,
                            "matlAllocProjectValidate": this.domain.currentSelectedRecord.matlAllocProjectValidate,
                        },
                        "locateCodeList": locationCodeList
                    };
                    if (this.domain.commentsTextUpdated && this.domain.actualCommentsText != this.domain.commentsText) {
                        params.commentText = this.domain.commentsText;
                        params.commentsChanged = true;
                    }
                    this.imSetupService.saveImSetup(params).subscribe(data => {
                        if (data.message) {
                            this.showWarningMessage(data.message);
                        } else {
                            this.updateDmWhereUsedList();
                            this.domain.originalGridData.unshift(data.imSetup);
                            this.domain.currentSelectedRecord = data.imSetup;
                            this.domain.newRecord = false;
                            this.domain.recordEdited = false;
                            this.domain.commentsTextUpdated = false;
                            this.domain.excludedLocationGridData = data.locateCodeList.map((element) => {
                                return {"locateCode": element};
                            });
                            this.domain.activeSelectedRevision = this.domain.currentSelectedRecord.revision;
                            this.updateIsFieldReadOnlySignal();
                            this.domain.dispatchEvent('IM_REVISION_HISTORY_RECORD_CHANGED');
                            this.cdr.markForCheck();
                        }
                    });
                });
            }
        });
    }

    openDownloadModuleTypeSettingsModal(): void {
        const component = this.downloadModuleTypeSettingsComponent();
        if (component) {
            component.showDownloadModuleTypeSettingsModal("TCM", this.domain.currentSelectedRecord.businessUnit);
        }
    }

    updateDmWhereUsedList(): void {
        if (this.domain.allAttachmentBarComponents && this.domain.allAttachmentBarComponents.length > 0) {
            const firstAttachment = this.domain.allAttachmentBarComponents[0];
            const currentSettings = firstAttachment.settings();
            this.domain.attachmentSettings = {
                ...currentSettings,
                prevAttachGrp: currentSettings.attachmentGrp,
                attachmentGrp: this.domain.currentSelectedRecord.commentsAttachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null,
                    null, "Parameters Comments", null)
            };

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.domain.attachmentSettings],
                firstAttachment.attachmentService,
                firstAttachment.lang()
            );
        }
    }
}
