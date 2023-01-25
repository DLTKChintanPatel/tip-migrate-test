'use strict';
import lodash from 'lodash';
import $log from 'hlog';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AmTypeCommonController } from './amTypeComon.controller';
import { AmTypeService } from './amType.service';
import { AmTypeDomain } from './amType.domain';
import { AmTypeUpdateSaveRequestDTO } from './../../../common/dataservice/dto/amTypeUpdateSaveRequestDTO.model';
import { TipAttachmentBarComponent } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { AmType } from './../../../common/dataservice/domain/amType.model';

@Component({
    selector: 'am-type',
    templateUrl: './amType.html'
})
export class AmTypeComponent extends AmTypeCommonController implements OnInit, OnDestroy {
    isScreenReadOnly: boolean;
    warningYesNoMessage: string;

    constructor(public domain: AmTypeDomain,
        public tipSharedService: TipSharedService,
        public amTypeService: AmTypeService) {
        super("amType", domain, tipSharedService, amTypeService);

        this.setScreenAccess();
    }
    
    
    ngOnInit(): void {
        super.onInit();
        this.setScreenAccess();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    // setRecord(record: AmType) {
    //     this.domain.currentSelectedRecord = record;
    //     this.setScreenAccess();
    //     this.domain.isScreenReadOnly = this.isScreenReadOnly;
    //     this.domain.dispatchEvent("AM_TYPE_RECORD_CHANGED");
    //     this.domain.dispatchEvent("AM_TYPE_RECORD_CHANGED_CHILD");
    // }

    setScreenAccess() {
        let menuItemAccess = lodash.get(this, "userData.menuAccessMap.AMfrmAmType472.accessType", "N");
        let currentSelectedRecordBu = lodash.get(this, "domain.currentSelectedRecord.businessUnit", null);
        if (menuItemAccess != "E" || this.domain.showHistory || (currentSelectedRecordBu && currentSelectedRecordBu != this.userData.businessUnit)) {
            this.isScreenReadOnly = true;
        } else {
            this.isScreenReadOnly = false;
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
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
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
                            this.warningYesNoMessage = this.vari[0].USE_AM_TYPE_HISTORY;
                            showModal('#amTypeYesNoParentWarningModal');
                        } else {
                            this.warningMessage = this.vari[0][data.message] || data.message;
                            showModal('#amTypeWarningModal');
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
                        this.setRecord(data.amType);
                        this.domain.dispatchEvent("SAVE_CONFIGURATION");
                        this.domain.clearFlags();
                    }
                });
        });
    }

    openDeleteConfirmModal() {
        if ( !this.domain.newRecord && this.domain.currentSelectedRecord ) {
            this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            showModal('#amTypeYesNoParentWarningModal')
        }
    }

    softWarningMessageClickYes() {
        switch (this.warningYesNoMessage) {
            case this.vari[0].DELETE_RECORD_CONFIRM:
                this.deleteAmTypeRecord();
                break;
            case this.vari[0].USE_AM_TYPE_HISTORY:
                this.updateSaveAmTypeRecord("true");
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
                    this.warningMessage = this.vari[0][data.message] || data.message;
                    showModal('#amTypeWarningModal')
                } else {
                    this.domain.amTypeGridData.splice(this.domain.amTypeGridData.indexOf(this.domain.currentSelectedRecord), 1);
                    this.domain.amTypeGridResults.splice(this.domain.amTypeGridResults.indexOf(this.domain.currentSelectedRecord), 1);
                    if (this.domain.amTypeGridResults.length) {
                        this.domain.currentRecordIndex = 0;
                        this.setRecord(this.domain.amTypeGridResults[0]);
                    }
                    this.domain.clearFlags();
                    this.tipSharedService.uiRouter.stateService.go('app.amtype.amtypelist');
                }
            });
    }

    cancelChanges() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarSettings)
        .then(() => {
            this.domain.currentRecordIndex = this.domain.newRecord ? this.domain.previouslySelectedRecordIndex : this.domain.currentRecordIndex;
            this.domain.clearFlags();
            this.domain.amTypeGridData = lodash.cloneDeep(this.domain.amTypeGridOriginalData);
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
            "amTypeExt":                 {
                "amTypePk":             0,
                "auditTypeCode":        '',
                "businessUnit":         this.userData.businessUnit,
                "notiTempltAssigned":   '',
                "notiTempltAudited":    '',
                "notiTempltWarnUser":   '',
                "notiTempltEscalation": ''
            }

        };

        this.domain.amTypeGridData.push(newAuditType);
        this.domain.currentSelectedRecord = newAuditType;
        this.domain.previouslySelectedRecordIndex = this.domain.currentRecordIndex;
        this.domain.currentRecordIndex = this.domain.amTypeGridData.length - 1;
        this.setScreenAccess();
        this.domain.isScreenReadOnly = this.isScreenReadOnly;
        this.dataChanged();
        this.tipSharedService.uiRouter.stateService.go('app.amtype.amtypeactivation')
        this.domain.isScreenReadOnly = false;
    }

    dataChanged() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    toggleHistory() {
        this.domain.showHistory = !this.domain.showHistory;
        this.setScreenAccess();
        this.domain.isScreenReadOnly = this.isScreenReadOnly;
        this.loadAuditTypeListGridData().then(() => {
            this.domain.dispatchEvent("AM_SHOW_HISTORY_CHANGED");
        });
    }

    // loadAuditTypeListGridData() {
    //     let dataPromise;
    //     if (!this.domain.showHistory) {
    //         let params: AuditTypesRequestDTO = {
    //             "businessUnit": this.userData.businessUnit
    //         };
    //         dataPromise = this.amTypeService.getAmTypeCurrentList(params);
    //     } else {
    //         const params: AuditTypeHistoryRequestDTO = {
    //             "auditTypeCode": this.domain.currentSelectedRecord.auditTypeCode,
    //             "businessUnit":  this.domain.currentSelectedRecord.businessUnit
    //         };
    //         dataPromise = this.amTypeService.getAuditTypeHistory(params);
    //     }

    //     return dataPromise.subscribe(data => {
    //         if (data.message) {
    //             let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
    //             this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    //         } else {
    //             if (data.amTypes && data.amTypes.length > 0) {
    //                 this.domain.amTypeGridData = data.amTypes;
    //                 this.domain.currentRecordIndex = 0;
    //                 this.setRecord(this.domain.amTypeGridData[0]);
    //             } else {
    //                 this.domain.amTypeGridData = [];
    //                 this.domain.currentSelectedRecord = {};
    //                 this.domain.currentRecordIndex = -1;
    //             }
    //             this.domain.amTypeGridOriginalData = lodash.cloneDeep(this.domain.amTypeGridData);
    //             this.domain.amTypeGridResults = lodash.cloneDeep(this.domain.amTypeGridData);
    //             this.domain.firstLoad = true;
    //         }
    //     });
    // }

    cleanup(eventType, event) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            // case "stateChange": {
            //     super.cleanup();
            //     // const goingToState = super.getGoingToState();  //TODO:
            //     $log.info( "goingtostate=", goingToState );
            //     const shouldPreventStateChange =  (this.domain.recordEdited || this.isLanguageEdited()) &&
            //         (!goingToState.startsWith('app.amtype') || goingToState === 'app.amtype.amtypelist');
            //     if ( shouldPreventStateChange ) {
            //         event.preventDefault();
            //         if (!this.domain.saveDataWarningModalActive) {
            //             this.domain.saveDataWarningModalActive = true;
            //             this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK)
            //                 .then(() => this.domain.saveDataWarningModalActive = false);
            //         }
            //     }
            //     doLogout = false;

            //     break;
            // }
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    isLanguageEdited() {
        return this.domain.localizationService.edited;
    }

    showWarningMessage(msg: string) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK)
    }

    disablePrevRecord() {
        return this.domain.currentRecordIndex == 0 || this.domain.amTypeGridResults.length == 0;
    }

    disableNextRecord() {
        return this.domain.currentRecordIndex == this.domain.amTypeGridResults.length - 1 || this.domain.amTypeGridResults.length == 0;
    }

    softWarningMessageClickNo() {
        switch ( this.warningYesNoMessage ) {
            case this.vari[0].USE_AM_TYPE_HISTORY:
                this.updateSaveAmTypeRecord("false");
                break;
            default:
                break;
        }
    }
}