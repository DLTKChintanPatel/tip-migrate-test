'use strict';
import {Component, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy} from '@angular/core';
import { Router } from '@angular/router';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {SpcParametersService} from './spcParameters.service';
import {SpcParametersDomain} from './spcParameters.domain';
import {SpcParametersCommonController} from "./spcParametersCommon.controller";
import * as lodash from 'lodash';
import {SpcSetupSaveRequestDTO} from "src/sm_client/app/common/dataservice/dto/spcSetupSaveRequestDTO.model";
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DownloadModuleTypeSettingsComponent } from 'src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { CommonModule } from '@angular/common';
@Component({
    selector: 'spc-parameters',
    templateUrl: './spcParameters.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        GenericCodeMaintenanceTabsComponent,
        CommonModule,
        DownloadModuleTypeSettingsComponent
    ]
})
export class SpcParameters extends SpcParametersCommonController implements OnInit, OnDestroy {
    spcParametersService: SpcParametersService;
    domain: SpcParametersDomain;
    tipSharedService: TipSharedService;

    downloadModuleTypeSettingsComponent = viewChild.required<DownloadModuleTypeSettingsComponent>(DownloadModuleTypeSettingsComponent);

    constructor(spcParametersService: SpcParametersService, spcParametersDomain: SpcParametersDomain,
                tipSharedService: TipSharedService, protected router: Router) {
        super("SpcParameters", spcParametersDomain, tipSharedService, router);

        this.domain = spcParametersDomain;
        this.userData = this.angularDataService.getUser().getUserData();
        this.spcParametersService = spcParametersService;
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

    createNewSpcParameters() {
        this.domain.currentSelectedOriginalRecord = this.domain.currentSelectedRecord;
        if (this.domain.originalGridData.length < 1) {
            this.domain.currentSelectedRecord = this.getDefaultSetup();
            this.domain.recordEdited = true;
        } else {
            if (this.domain.originalGridData.some(item => item.spcsetupSn > this.domain.currentSelectedRecord.spcsetupSn)) {
                let warningMessage = this.lang().SELECTING_A_PREVIOUS_REVISION_WILL_REVERT_ALL_PARAMETERS_TO_MATCH_THE_SETTING_OF_THE_HIGHLIGHTED_EARLIER_REVISION_DO_YOU_WISH_TO_CONTINUE;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedOriginalRecord);
                        this.domain.currentSelectedRecord.spcsetupSn = Math.max(...this.domain.originalGridData.map(item => item.spcsetupSn)) + 1;
                        this.domain.recordEdited = true;
                        this.domain.currentSelectedRecord.revisionDate = null;
                        this.domain.currentSelectedRecord.revisedBy = this.userData.loginId;
                    }
                });
            } else {
                this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedOriginalRecord);
                this.domain.currentSelectedRecord.revisionDate = null;
                this.domain.currentSelectedRecord.revisedBy = this.userData.loginId;
                this.domain.recordEdited = true;
            }
        }

        this.domain.dispatchEvent('SPC_PARAMETERS_RECORD_CHANGED');
        this.navToTab("generalTab");
    }

    getDefaultSetup() {
        return {
            "skipToNext": "F",
            "wdsBarCode": "F",
            "skipObviousOut": "F",
            "varContrlLimits": "F",
            "machValidate": "N",
            "maxMinFactor": null,
            "defaultSubgroups": 25,
            "recordIpMeasure": "F",
            "recordRiMeasure": "F",
            "operationValidate": "O",
            "dfltKeyValue": "N/A",
            "businessUnit": this.userData.businessUnit,
            "commentsMtsn": null,
            "attachmentGrp": 0,
            "removeRsltForFromri": "N",
            "removeRsltForFromip": "N",
            "riEmailRecipient": null,
            "ipEmailRecipient": null,
            "shopEmailRecipient": null,
            "commentsText": null,
            "commentsUpdated": false
        };
    }

    cancelChanges() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.clearFlags();
            this.domain.dispatchEvent('SPC_PARAMETERS_RECORD_CHANGED');
        });
    }

    clearFlags() {
        this.domain.currentSelectedRecord = this.domain.currentSelectedOriginalRecord;
        this.domain.recordEdited = false;
    }

    saveChanges() {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            let params: SpcSetupSaveRequestDTO = {
                "spcSetup": this.domain.currentSelectedRecord,
                "businessUnit": this.userData.businessUnit
            };

            this.spcParametersService.saveSpcSetup(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.updateDmWhereUsedList();
                    if (data.spcSetup != null) {
                        this.domain.currentSelectedRecord = lodash.cloneDeep(data.spcSetup);
                        this.domain.originalGridData.unshift(data.spcSetup);
                        this.domain.currentGridResults.unshift(data.spcSetup);
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedOriginalRecord = this.domain.currentSelectedRecord;
                        this.domain.recordEdited = false;
                        this.domain.refreshDataSource.update(v => v + 1);
                        this.domain.dispatchEvent('SPC_PARAMETERS_RECORD_CHANGED');
                    }
                }
            });
        });
    }

    openDownloadModuleTypeSettingsModal(): void {
        this.downloadModuleTypeSettingsComponent().showDownloadModuleTypeSettingsModal("SPC", this.domain.currentSelectedRecord.businessUnit);
    }

    updateDmWhereUsedList(): void {
        if (this.domain.allAttachmentBarComponents && this.domain.allAttachmentBarComponents.length > 0) {
            const firstAttachment = this.domain.allAttachmentBarComponents[0];
            const currentSettings = firstAttachment.settings();
            const dmWhereUsedDTOList = [{
                attachmentGrp:    this.domain.currentSelectedRecord.attachmentGrp ?? 0,
                prevAttachGrp:    currentSettings.attachmentGrp ?? 0,
                whereUsedModule:  "SPC(CA)",
                moduleType:       currentSettings.moduleType,
                businessUnit:     currentSettings.businessUnit,
                paramTypeCode:    "SPC",
                attachBarName:    "SPC Parameter Comments",
            }];
            this.domain.attachmentSettings = {
                ...currentSettings,
                prevAttachGrp: currentSettings.attachmentGrp,
                attachmentGrp: this.domain.currentSelectedRecord.attachmentGrp,
                dmWhereUsedDTOList: dmWhereUsedDTOList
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
