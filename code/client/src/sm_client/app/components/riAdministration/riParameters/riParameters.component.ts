'use strict';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {RiParametersService} from './riParameters.service';
import {RiParametersDomain} from './riParameters.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { RiParametersCommonController } from './riParametersCommon.controller';
import { LocalizationService } from 'src/sm_client/app/common/localizationService/localizationService';
import * as lodash from 'lodash';
import { RISetupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rISetupRequestDTO.model';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { DownloadModuleTypeSettingsComponent } from '../../downloadModuleTypeSettings/downloadModuleTypeSettings.component';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';

@Component({
	selector: 'ri-parameters',
    templateUrl: './riParameters.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        DownloadModuleTypeSettingsComponent
    ]
})
export class RiParameters extends RiParametersCommonController implements OnInit, OnDestroy{
    riParametersService: RiParametersService;
    angularDataService: AngularDataService;
    domain: RiParametersDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(DownloadModuleTypeSettingsComponent) downloadModuleTypeSettingsComponent: DownloadModuleTypeSettingsComponent;	

    constructor(riParametersService: RiParametersService,
        riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService, router: Router) {
        super("riParameters", riParametersService, riParametersDomain, tipSharedService, router);

        this.domain = riParametersDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.riParametersService = riParametersService;
        // Removed UI-Router reference - replaced with NavigationService
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain.stateController = this;
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        if (!this.tipSharedService.stateInfoService || !this.tipSharedService.stateInfoService.getCurrentState().includes('/app/riparameters/uiconfiguration')) {
            this.domain.localizationService = this.createLocalizationService(this.tipSharedService);
            this.domain.localizationService.initialize(true);
        }
        super.activate();
    }

    prevRecord() {
        if (this.checkNavigationValidity()) {
            this.openSaveCancelWarningModal();
            return;
        }

        if (this.domain.currentRevisionHistoryGridResults && this.domain.currentRevisionHistoryGridResults.length > 1 && this.domain.currentRevisionHistoryIndex > 0) {
            this.domain.currentRevisionHistoryIndex--;
            this.setRecord(this.domain.currentRevisionHistoryGridResults[this.domain.currentRevisionHistoryIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) {
            this.openSaveCancelWarningModal();
            return;
        }

        if (this.domain.currentRevisionHistoryGridResults && this.domain.currentRevisionHistoryGridResults.length > 1 && this.domain.currentRevisionHistoryIndex < this.domain.currentRevisionHistoryGridResults.length - 1) {
            this.domain.currentRevisionHistoryIndex++;
            this.setRecord(this.domain.currentRevisionHistoryGridResults[this.domain.currentRevisionHistoryIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) {
            this.openSaveCancelWarningModal();
            return;
        }

        if (this.domain.currentRevisionHistoryGridResults && this.domain.currentRevisionHistoryGridResults.length > 1) {
            this.domain.currentRevisionHistoryIndex = 0;
            this.setRecord(this.domain.currentRevisionHistoryGridResults[this.domain.currentRevisionHistoryIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) {
            this.openSaveCancelWarningModal();
            return;
        }

        if (this.domain.currentRevisionHistoryGridResults && this.domain.currentRevisionHistoryGridResults.length > 1) {
            this.domain.currentRevisionHistoryIndex = this.domain.currentRevisionHistoryGridResults.length - 1;
            this.setRecord(this.domain.currentRevisionHistoryGridResults[this.domain.currentRevisionHistoryIndex]);
        }
    }

    setRecord(record) {
        this.domain.loadRiSetupByRevision = true;
        this.domain.currentSelectedRevision = record;
        this.domain.currentRiSetupSn = this.domain.currentSelectedRevision.risetupSn;
        this.domain.dispatchEvent('RI_REVISION_HISTORY_RECORD_CHANGED');
    }

    allowFirst() {
        return !this.domain.recordIsEdited && !this.isLanguageEdited() && this.domain.currentRevisionHistoryIndex != 0 && this.domain.currentRevisionHistoryGridResults.length;
    }

    allowPrev() {
        return !this.domain.recordIsEdited && !this.isLanguageEdited() && this.domain.currentRevisionHistoryIndex != 0 && this.domain.currentRevisionHistoryGridResults.length;
    }

    allowNext() {
        return !this.domain.recordIsEdited && !this.isLanguageEdited() && this.domain.currentRevisionHistoryIndex != this.domain.currentRevisionHistoryGridResults.length - 1 && this.domain.currentRevisionHistoryGridResults.length;
    }

    allowLast() {
        return !this.domain.recordIsEdited && !this.isLanguageEdited() && this.domain.currentRevisionHistoryIndex != this.domain.currentRevisionHistoryGridResults.length - 1 && this.domain.currentRevisionHistoryGridResults.length;
    }

    canCreate() {
        return !this.domain.isScreenReadOnly && !this.domain.recordIsEdited && !this.isLanguageEdited();
    }

    canSave() {
        return !this.domain.isScreenReadOnly && (this.domain.recordIsEdited || this.isLanguageEdited());
    }

    canCancel() {
        return !this.domain.isScreenReadOnly && (this.domain.recordIsEdited || this.isLanguageEdited());
    }

    cancelChanges() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBar).then(() => {
            this.domain.cancelChanges();
            this.domain.localizationService.cancelChanges();
            this.domain.revisionHistoryData.splice(0, 1);
            this.domain.currentRevisionHistoryIndex = 0;
            this.domain.currentSelectedRevision = lodash.cloneDeep(this.domain.riSetup);
            this.domain.currentRiSetupSn = this.domain.currentSelectedRevision.risetupSn;
            this.domain.dispatchEvent('CANCEL_RI_PARAMETERS_CHANGES');
        });
    }

    saveAllChanges() {
        let languageUpdatePromise = Promise.resolve(this.domain.recordIsEdited);
        if (this.isLanguageEdited()) {
            languageUpdatePromise = this.domain.localizationService.saveChanges();
        }
        if (this.domain.recordIsEdited) {
            languageUpdatePromise.then(moveForward => moveForward && this.validateChanges() && this.saveChanges());
        }
    }

    validateChanges(): boolean {
        if (this.domain.currentSelectedRevision.ignorePartRev == "T" && !this.domain.currentSelectedRevision.substPartRev) {
            this.showMessageBox("SUBST_PART_REV_REQUIRED", this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    saveChanges(suppressEvent = false) {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBar).then(() => {
            if(this.domain.currentSelectedRevision.promptUserForComInpRev === 'F') {
                this.domain.currentSelectedRevision.forceReversalComment = 'F'
            }
            let params : RISetupRequestDTO = {
                "riSetup": this.domain.currentSelectedRevision,
            };
            if (this.domain.identificationUILayoutChanged) {
                params.screenName = this.domain.identificationScreenName;
                params.layoutObject = this.domain.identificationUILayout;
            }
            if (this.domain.commentsTextUpdated && this.domain.actualCommentsText != this.domain.currentSelectedRevision.commentsText) {
                params.commentsText = this.domain.currentSelectedRevision.commentsText;
                params.commentsChanged = true;
            }
            if (this.domain.pageHeaderTextUpdated && this.domain.actualPageHeaderText != this.domain.currentSelectedRevision.pageHeaderText) {
                params.pageHeaderText = this.domain.currentSelectedRevision.pageHeaderText;
                params.pageHeaderChanged = true;
            }
            if (this.domain.pageFooterTextUpdated && this.domain.actualPageFooterText != this.domain.currentSelectedRevision.pageFooterText) {
                params.pageFooterText = this.domain.currentSelectedRevision.pageFooterText;
                params.pageFooterChanged = true;
            }
            return this.riParametersService.createRevision(params).subscribe(data => {
                if (data.message) {
                    let message = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else {
                    this.updateDmWhereUsedList();
                    this.domain.cancelChanges();
                    return this.getRiSetup().then(() => {
                        this.domain.loadRevisionHistoryGrid();
                        this.domain.loadRevisions = false;
                        if (!suppressEvent) {
                            this.domain.dispatchEvent('RI_SETUP_LOADED', [ true ]);
                        }
                        return true;
                    });
                }
            });
        });
    }

    createLocalizationService(tipSharedService: TipSharedService) {
        this.domain.localizationService = new LocalizationService(tipSharedService, {
            "labelEditEnabled":     this.isUiLabelEditEnabled(),
            "exceptionOccurred":    (message) => this.showWarningMessage(message),
            "selectingNewLanguage": () => {
                return this.isSelectingNewLanguageAllowed();
            },
            "onNewLangSelected": () => {
                this.domain.dispatchEvent("UI_CONFIG_LANGUAGE_CHANGED");
            }
        });
        return this.domain.localizationService;
    }

    isSelectingNewLanguageAllowed() {
        if (this.domain.recordIsEdited || this.isLanguageEdited()) {
            this.showWarningMessage("SAVE_DATA_WARNING");
            return false;
        }
        return true;
    }

    isUiLabelEditEnabled() {
        return this.userData.isWebAdmin;
    }

    openDownloadModuleTypeSettingsModal(): void {
        this.downloadModuleTypeSettingsComponent.showDownloadModuleTypeSettingsModal("RI", this.domain.currentSelectedRevision.businessUnit);
    }

    updateDmWhereUsedList(): void {
        if (this.domain.allAttachmentBar && this.domain.allAttachmentBar.length > 0) {
            this.domain.allAttachmentBar.forEach((att, index) => {
                const currentSettings = att.settings();
                this.domain.allAttachmentBarSettings[index] = {
                    ...currentSettings,
                    prevAttachGrp: currentSettings.attachmentGrp,
                    attachmentGrp: this.domain.currentSelectedRevision.attachmentGrp,
                    // Currently, domain.allAttachmentBar is implemented to only contain the Comments tab Attachment Bar.
                    // Therefore, we are incorporating DM Where Used within the loop. However, if we decide to add any other Attachment Bar to domain.allAttachmentBar in the future,
                    // we must handle this with caution. This is because the current usage of DM Where Used is specifically designed for the Comments tab Attachment Bar.
                    additionalDmWhereUsedData: getAdditionalDmWhereUsedData("RI Parameters", null, null,
                        "Parameter Comments", null)
                };
            });

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                this.domain.allAttachmentBarSettings,
                this.domain.allAttachmentBar[0].attachmentService,
                this.domain.allAttachmentBar[0].lang()
            );
        }
    }
}
