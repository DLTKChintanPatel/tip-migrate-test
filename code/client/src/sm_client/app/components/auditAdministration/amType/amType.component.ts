import { RouterModule, Router } from '@angular/router';
'use strict';
import * as lodash from 'lodash';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AmTypeCommonController } from './amTypeCommon.controller';
import { AmTypeService } from './amType.service';
import { AmTypeDomain } from './amType.domain';
import { AmTypeUpdateSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amTypeUpdateSaveRequestDTO.model';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { AmType } from 'src/sm_client/app/common/dataservice/domain/amType.model';
import { StateTransitionInfo, CleanUpEvents } from './../../baseComponent.controller';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';

@Component({
    selector: 'am-type',
    templateUrl: './amType.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
    ]
})
export class AmTypeComponent extends AmTypeCommonController implements OnInit, OnDestroy {
    isScreenReadOnly: boolean;
    warningYesNoMessage: string;

    constructor(public domain: AmTypeDomain, public tipSharedService: TipSharedService, public amTypeService: AmTypeService, public navigationService: NavigationService, router: Router) {
        super("amType", domain, tipSharedService, amTypeService, navigationService, router);
    }
    
    ngOnInit(): void {
        super.onInit();
        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("/app/amtype")) {
            this.domain.clear();
        }
        this.setScreenAccess();
        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setScreenAccess() {
        let menuItemAccess = lodash.get(this, "userData.menuAccessMap.AMfrmAmType472.accessType", "N");
        let currentSelectedRecordBu = lodash.get(this, "domain.currentSelectedRecord.businessUnit", null);
        if (menuItemAccess != "E" || this.domain.showHistory || (currentSelectedRecordBu && currentSelectedRecordBu != this.userData.businessUnit)) {
            this.isScreenReadOnly = true;
            this.domain.isScreenReadOnly = this.isScreenReadOnly;
        } else {
            this.isScreenReadOnly = false;
            this.domain.isScreenReadOnly = this.isScreenReadOnly;
        }
    }

    firstRecord() {
        if (this.domain.amTypeGridResults && this.domain.amTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.amTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    prevRecord() {
        if (this.domain.amTypeGridResults && this.domain.amTypeGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.amTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.amTypeGridResults && this.domain.amTypeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.amTypeGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.amTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.amTypeGridResults && this.domain.amTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.amTypeGridResults.length - 1;
            this.setRecord(this.domain.amTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    saveAllChanges() {
        let languageUpdatePromise = Promise.resolve(!this.domain.saveDataDisable);
        if (this.isLanguageEdited()) {
            languageUpdatePromise = this.domain.localizationService.saveChanges();
        }
        if (!this.domain.saveDataDisable) {
            languageUpdatePromise.then(moveForward => moveForward && this.updateSaveAmTypeRecord());
        }
    }

    validateAmTypeRecordUpdate() {
        let auditTypeCode = lodash.get(this, "domain.currentSelectedRecord.auditTypeCode", null);
        if (isNullOrEmpty(auditTypeCode)) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_AN_AUDIT_TYPE_CODE_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    updateSaveAmTypeRecord(useHist?: string) {
        if (!this.validateAmTypeRecordUpdate()) {
            return;
        }
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            const params: AmTypeUpdateSaveRequestDTO = {
                "amType":         this.domain.currentSelectedRecord,
                "isDeleting":     false,
                "businessUnit":   this.userData.businessUnit,
                "memoText":       this.domain.memoText,
                "memoTextEdited": this.domain.memoTextEdited,
                "histReactivate": useHist
            };

            return this.amTypeService
                .updateSaveAmTypeRecord(params)
                .subscribe(data => {
                    if (data.message) {
                        if (data.message === 'USE_AM_TYPE_HISTORY') {
                            this.warningYesNoMessage = this.lang().USE_AM_TYPE_HISTORY;
                            this.tipSharedService.messageDialogBoxService.show(this.warningYesNoMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((res) => {
                                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.softWarningMessageClickYes();
                                } else {
                                    this.softWarningMessageClickNo();
                                }
                            })
                        } else {
                            this.tipSharedService.messageDialogBoxService.show(this.lang()[data.message] || data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    } else {
                        if (this.domain.newRecord) {
                            this.domain.amTypeGridData = this.domain.amTypeGridData.filter(row => row.amTypePk > 0);
                            this.domain.amTypeGridData.push(data.amType);
                            this.domain.amTypeGridOriginalData = lodash.cloneDeep(this.domain.amTypeGridData);
                            this.domain.amTypeGridResults.push(data.amType);
                            this.domain.currentRecordIndex = this.domain.amTypeGridResults.length - 1;
                        } else {
                            let index = this.domain.amTypeGridData.indexOf(this.domain.currentSelectedRecord);
                            if (index != -1) {
                                this.domain.amTypeGridData[index] = data.amType;
                            }
                            this.domain.amTypeGridResults[this.domain.currentRecordIndex] = data.amType;
                            this.domain.amTypeGridOriginalData = lodash.cloneDeep(this.domain.amTypeGridData);
                        }
                        this.domain.currentSelectedRecord = data.amType;
                        
                        // ANGULAR 20 FIX: Ensure amTypeExt is initialized with required properties
                        if (!this.domain.currentSelectedRecord.amTypeExt) {
                            this.domain.currentSelectedRecord.amTypeExt = {};
                        }
                        if (!this.domain.currentSelectedRecord.amTypeExt.hasOwnProperty('useAmTypePassFailCodeRel')) {
                            this.domain.currentSelectedRecord.amTypeExt.useAmTypePassFailCodeRel = 'F';
                        }
                        if (!this.domain.currentSelectedRecord.amTypeExt.hasOwnProperty('notiTempltAssigned')) {
                            this.domain.currentSelectedRecord.amTypeExt.notiTempltAssigned = '';
                        }
                        
                        this.updateDmWhereUsedList();
                        this.setScreenAccess();
                        this.domain.dispatchEvent("SAVE_CONFIGURATION");
                        this.domain.clearFlags();
                    }
                });
        });
    }

    openDeleteConfirmModal() {
        if ( !this.domain.newRecord && this.domain.currentSelectedRecord ) {
            this.warningYesNoMessage = this.lang().DELETE_RECORD_CONFIRM;
            this.tipSharedService.messageDialogBoxService.show(this.warningYesNoMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((res) => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.softWarningMessageClickYes();
                } else {
                    this.softWarningMessageClickNo();
                }
            })
        }
    }

    softWarningMessageClickYes() {
        switch (this.warningYesNoMessage) {
            case this.lang().DELETE_RECORD_CONFIRM:
                this.deleteAmTypeRecord();
                break;
            case this.lang().USE_AM_TYPE_HISTORY:
                this.updateSaveAmTypeRecord("true");
                break;
        }
    }

    softWarningMessageClickNo() {
        switch ( this.warningYesNoMessage ) {
            case this.lang().USE_AM_TYPE_HISTORY:
                this.updateSaveAmTypeRecord("false");
                break;
            default:
                break;
        }
    }

    deleteAmTypeRecord() {
        const params: AmTypeUpdateSaveRequestDTO = {
            "amType":         this.domain.currentSelectedRecord,
            "isDeleting":     true,
            "businessUnit":   this.userData.businessUnit,
            "memoText":       this.domain.memoText,
            "memoTextEdited": this.domain.memoTextEdited
        };

        return this.amTypeService
            .updateSaveAmTypeRecord(params)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.lang()[data.message] || data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.amTypeGridData.splice(this.domain.amTypeGridData.indexOf(this.domain.currentSelectedRecord), 1);
                    this.domain.amTypeGridResults.splice(this.domain.amTypeGridResults.indexOf(this.domain.currentSelectedRecord), 1);
                    if (this.domain.amTypeGridResults.length) {
                        this.domain.currentRecordIndex = 0;
                        this.setRecord(this.domain.amTypeGridResults[0]);
                    } else {
                        this.domain.currentSelectedRecord = {};
                    }
                    this.domain.clearFlags();
                    this.navigate(['/app/amtype/amtypelist']);
                }
            });
    }

    cancelChanges() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents)
        .then(() => {
            this.domain.currentRecordIndex = this.domain.newRecord ? this.domain.previouslySelectedRecordIndex : this.domain.currentRecordIndex;
            this.domain.clearFlags();
            this.domain.amTypeGridData = lodash.cloneDeep(this.domain.amTypeGridOriginalData);
            this.domain.amTypeGridResults = lodash.cloneDeep(this.domain.amTypeGridData);
            this.domain.localizationService.cancelChanges();
            this.setRecord(this.domain.amTypeGridData[this.domain.currentRecordIndex]);
        });
    }

    createNewAmType() {
        this.domain.newRecord = true;
        const newAuditType: AmType = {
            "amTypePk":                  0,
            "auditTypeCode":             '',
            "typeDesc":                  '',
            "businessUnit":              this.userData.businessUnit,
            "schedDateRelTo":            'C',
            "alwDateInspEdit":           'F',
            "statusRequired":            'F',
            "pventClsWOpnCa":            'F',
            "vupdateResults":            'M',
            "lockFactoryFld":            'F',
            "lockProjectFld":            'F',
            "resetEscIfReassign":        'T',
            "allowCompleteWithoutCa":    'N',
            "attachmentGrp":             0,
            "typeCostPopup":             'N',
            "popupComplete":             'F',
            "lockDateCompleted":         'T',
            "passCritInstToCa":          'T',
            "reqPassFail":               'N',
            "clearSupplier":             'F',
            "clearProject":              'F',
            "clearLocation":             'F',
            "clearFactory":              'F',
            "programValidate":           'O',
            "customerValidate":          'O',
            "lockSiteCode":              'F',
            "clearSiteCode":             'F',
            "reqSupSiteCode":            'F',
            "useTypeToCaTypeRel":        'F',
            "forceSummary":              'F',
            "alwDateCompleteEdit":       'F',
            "showAuditScoring":          'O',
            "activateScheduleComments":  'F',
            "reqApprovalBeforeComplete": 'F',
            "fracasValidate":            'O',
            "siteCodeValidate":          'O',
            "locationValidate":          'O',
            "supplierValidate":          'O',
            "projectValidate":           'O',
            "processValidate":           'O',
            "factoryValidate":           'O',
            "commodityValidate":         'O',
            "partgroupValidate":         'O',
            "pnValidate":                'O',
            "showTabProcessCode":        'T',
            "showTabCommCode":           'T',
            "showTabPartGroup":          'T',
            "showTabPartNumber":         'T',
            "auditGrpOrder":             1,
            "procGrpOrder":              2,
            "pgrpGrpOrder":              3,
            "commGrpOrder":              4,
            "specGrpOrder":              5,
            "useAmTypePassFailCodeRel": 'F',
            "amTypeExt":                 {
                "amTypePk":             0,
                "auditTypeCode":        '',
                "businessUnit":         this.userData.businessUnit,
                "notiTempltAssigned":   '',
                "notiTempltAudited":    '',
                "notiTempltWarnUser":   '',
                "notiTempltEscalation": '',
                "useAmTypePassFailCodeRel": 'F'
            },
            "customerNameValidate":      'O',
        };

        this.domain.amTypeGridData.push(newAuditType);
        this.domain.currentSelectedRecord = newAuditType;
        this.domain.previouslySelectedRecordIndex = this.domain.currentRecordIndex;
        this.domain.currentRecordIndex = this.domain.amTypeGridData.length - 1;
        this.setScreenAccess();
        this.domain.isScreenReadOnly = this.isScreenReadOnly;
        this.dataChanged();
        this.navigate(['/app/amtype/amtypeactivation'])
        this.domain.isScreenReadOnly = false;
    }

    toggleHistory() {
        this.domain.showHistory = !this.domain.showHistory;
        this.setScreenAccess();
        this.domain.isScreenReadOnly = this.isScreenReadOnly;
        this.loadAuditTypeListGridData().then(() => {
            this.domain.dispatchEvent("AM_SHOW_HISTORY_CHANGED");
        });
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) { 
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                const goingToState = transitionInfo.goingToState; 
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                const shouldPreventStateChange =  (this.domain.recordEdited || this.isLanguageEdited()) &&
                    (!goingToState.startsWith('/app/amtype') || goingToState === '/app/amtype/amtypelist');
                if ( shouldPreventStateChange ) {
                    if (!this.domain.saveDataWarningModalActive) {
                        this.domain.saveDataWarningModalActive = true;
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(() => this.domain.saveDataWarningModalActive = false);
                    }
                    doLogout = false;
                }
                break;
            }
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");  
                break;
            case "tip:logout":
                // TODO: Fix hlog usage - $log.info("unloadHandler");
                super.cleanup(eventType);     
                doLogout = false;
                break;
        }
        return doLogout;
    }

    disablePrevRecord() {
        return this.domain.currentRecordIndex == 0 || this.domain.amTypeGridResults.length == 0;
    }

    disableNextRecord() {
        return this.domain.currentRecordIndex == this.domain.amTypeGridResults.length - 1 || this.domain.amTypeGridResults.length == 0;
    }

    updateDmWhereUsedList(): void {
        if (this.domain.allAttachmentBarComponents && this.domain.allAttachmentBarComponents.length > 0) {
            const firstAttachment = this.domain.allAttachmentBarComponents[0];
            const currentSettings = firstAttachment.settings();
            this.domain.attachmentSettings = {
                ...currentSettings,
                prevAttachGrp: currentSettings.attachmentGrp,
                attachmentGrp: this.domain.currentSelectedRecord.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(this.domain.currentSelectedRecord.auditTypeCode
                    , null, null, "AM Type Comments", null)
            };

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.domain.attachmentSettings],
                this.domain.allAttachmentBarComponents[0].attachmentService,
                this.domain.allAttachmentBarComponents[0].lang()
            );
        }
    }
}// Missing CommonModule export
