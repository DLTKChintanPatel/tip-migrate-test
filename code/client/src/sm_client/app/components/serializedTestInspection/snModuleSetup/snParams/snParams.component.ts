'use strict';
import { RouterModule, Router } from '@angular/router';
import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SnParamsDomain } from "./snParams.domain";
import { SnParamsService } from "./snParams.service";
import * as lodash from 'lodash';
import { SnParamsCommonController } from "./snParamsCommon.controller";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { UpdateSnSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateSnSetupRequestDTO.model";
import { LocalizationServiceType } from "src/sm_client/app/common/localizationService/localizationService.type";
import { LocalizationService } from "src/sm_client/app/common/localizationService/localizationService";
import { DownloadModuleTypeSettingsComponent } from "../../../downloadModuleTypeSettings/downloadModuleTypeSettings.component";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";

@Component({
	selector: 'sn-params',
    templateUrl: './snParams.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        DownloadModuleTypeSettingsComponent
    ]
})
export class SnParams extends SnParamsCommonController implements OnInit, OnDestroy {

    @ViewChild(DownloadModuleTypeSettingsComponent) downloadModuleTypeSettingsComponent: DownloadModuleTypeSettingsComponent;
    
    constructor(domain: SnParamsDomain, public tipSharedService: TipSharedService, snParamsService: SnParamsService, router: Router) {
        super("snParams", domain, tipSharedService, snParamsService, router);

        this.angularDataService = tipSharedService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
        this.validateUnAuthorizedAccess('SNfrmSnSetup482');
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    activate() {
        super.activate();
        if (!this.navigationService.getCurrentState().name.includes('/app/snparams/snparamsuiconfig')) {
            this.domain.localizationService = this.createLocalizationService();
            this.domain.localizationService.initialize(true);
        }
    }

    createLocalizationService() {
        let options: LocalizationServiceType = {
            "labelEditEnabled":     this.isUiLabelEditEnabled(),
            "exceptionOccurred":    (message) => this.showWarningMessage(message),
            "selectingNewLanguage": () => {
                return this.isSelectingNewLanguageAllowed();
            },
            "onNewLangSelected": () => {
                this.domain.dispatchEvent('UI_CONFIG_LANGUAGE_CHANGED');
            }
        }
        return new LocalizationService(this.tipSharedService, options);
    }

	isSelectingNewLanguageAllowed() {
        if (!this.domain.saveDataDisable || this.isLanguageEdited()) {
            this.showWarningMessage("SAVE_DATA_WARNING");
            return false;
        }
        return true;
    }

	isUiLabelEditEnabled() {
        return this.userData.isWebAdmin;
    }

    cancelEdit() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.resetFlags();
            this.domain.localizationService.cancelChanges();
            this.domain.selectedListRow = lodash.cloneDeep(this.domain.originalRecord);
            this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
        });
    }

    checkSaveDataFlag () {
        return this.domain.saveDataDisable && !this.isLanguageEdited();
    }

    allowPrev() {
        return this.domain.currentGridResults && this.domain.saveDataDisable && !this.isLanguageEdited() && this.domain.currentSnParamsRecordIndex > 0;
    }

    allowNext() {
        return this.domain.currentGridResults && this.domain.saveDataDisable && !this.isLanguageEdited() && this.domain.currentSnParamsRecordIndex < (this.domain.currentGridResults.length - 1);
    }

    createNewRevision() {
        if (this.domain.selectedListRow && this.domain.selectedListRow.snsetupSn > 0) {
            if (this.domain.selectedListRow.isActive == 'F') {
                let warningMessage = this.lang().DO_YOU_WISH_TO_REVERT;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then( response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.dataChanged();
                    }
                });
            } else {
                this.dataChanged();
                if (this.tipSharedService.stateInfoService.getCurrentState() == "/app/snparams/snparamshistlist") {
                    this.navigate(['/app/snparams/snparamsvalidation'], {});
                }
            }
        } else {
            this.domain.selectedListRow = this.domain.getDefaults();
            this.dataChanged();
            if (this.tipSharedService.stateInfoService.getCurrentState() == "/app/snparams/snparamshistlist") {
                this.navigate(['/app/snparams/snparamsvalidation'], {});
            }
        }
    }

    saveAllChanges() {
        let languageUpdatePromise = Promise.resolve(!this.domain.saveDataDisable);
        if (this.isLanguageEdited()) {
            languageUpdatePromise = this.domain.localizationService.saveChanges();
        }
        if (!this.domain.saveDataDisable) {
            languageUpdatePromise.then(moveForward => moveForward && this.saveWarningPrompt());
        }
    }

    saveWarningPrompt() {
        if (this.domain.selectedListRow ) {
            if (this.domain.selectedListRow.snsetupSn > 0) {
                let warningMessage = this.lang().DO_YOU_WISH_TO_UPDATE_SNSETUP;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then( response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.saveDataToDb();
                    }
                });
            } else if (this.domain.selectedListRow.snsetupSn == 0) {
                this.saveDataToDb();
            }
        } else {
            let warningMessage = this.lang().PLEASER_SELECT_A_RECORD_BEFORE_SAVING;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    saveDataToDb() {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            if (this.domain.selectedListRow && this.domain.selectedListRow.businessUnit) {
                let params: UpdateSnSetupRequestDTO = {
                    "snSetupRecord":   this.domain.selectedListRow,
                    "uiConfigChanges": this.domain.isFromUIConfig ? "T" : "F",
                    "businessUnit":    this.domain.selectedListRow.businessUnit
                };
                this.snParamsService.updateSnSetup(params).subscribe(data =>{
                    if (data.message) {
                        let messageList = data.message.split(',');
                        let warningMessage = "";
                        messageList.forEach(messageKey => {
                            if(warningMessage.length > 0) {
                                warningMessage += '\n';
                            }
                            warningMessage += this.getVariMessage(messageKey);
                        });
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.updateDmWhereUsedList();
                        if (data.snSetupRecord) {
                            this.resetFlags();
                            this.domain.selectedListRow.isActive = "F";
                            if (this.domain.snParamsGridData.length > 0) {
                                let snList = this.domain.snParamsGridData.map(ele => ele.snsetupSn);
                                let index = snList.indexOf(Math.max(...snList));
                                if (index > -1) {
                                    this.domain.snParamsGridData[index].isActive = "F";
                                }
                            }
                        }
                        this.domain.currentSnParamsRecordIndex = 0;
                        this.domain.selectedListRow = data.snSetupRecord;
                        this.domain.selectedListRow.isActive = "T";
                        this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED', {
                            payload : true
                        });
                        this.domain.originalRecord = lodash.cloneDeep(this.domain.selectedListRow);
                        this.domain.snParamsGridData.splice(0, 0, this.domain.selectedListRow);
                        this.domain.currentGridResults = lodash.cloneDeep(this.domain.snParamsGridData);
                        if (!this.tipSharedService.stateInfoService.getCurrentState().includes('/app/snparams/snparamsuiconfig')) {
                            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
                        }
                    }
                });
            }
        });
    }

    isLanguageEdited() {
        return this.domain.localizationService?.edited;
    }

    prevRecord () {
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentSnParamsRecordIndex > 0 ) {
            this.domain.currentSnParamsRecordIndex--;
            this.setRecord( this.domain.currentGridResults[this.domain.currentSnParamsRecordIndex] );
        }
    }

    nextRecord () {
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentSnParamsRecordIndex < this.domain.currentGridResults.length - 1 ) {
            this.domain.currentSnParamsRecordIndex++;
            this.setRecord( this.domain.currentGridResults[this.domain.currentSnParamsRecordIndex] );
        }
    }

    firstRecord () {
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
            this.domain.currentSnParamsRecordIndex = 0;
            this.setRecord( this.domain.currentGridResults[this.domain.currentSnParamsRecordIndex] );
        }
    }

    lastRecord () {
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
            this.domain.currentSnParamsRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord( this.domain.currentGridResults[this.domain.currentSnParamsRecordIndex] );
        }
    }
    
    openDownloadModuleTypeSettingsModal(): void {
        this.downloadModuleTypeSettingsComponent.showDownloadModuleTypeSettingsModal("SN", this.domain.selectedListRow.businessUnit);
    }

    updateDmWhereUsedList(): void {
        if (this.domain.allAttachmentBarComponents && this.domain.allAttachmentBarComponents.length > 0) {
            const firstAttachment = this.domain.allAttachmentBarComponents[0];
            const currentSettings = firstAttachment.settings();
            this.domain.attachmentSettings = {
                ...currentSettings,
                prevAttachGrp: currentSettings.attachmentGrp,
                attachmentGrp: this.domain.selectedListRow.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData("SN", null,
                    null, "Parameter Comments", null)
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
