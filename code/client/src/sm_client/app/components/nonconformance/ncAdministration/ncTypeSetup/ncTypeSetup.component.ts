'use strict';
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NcTypeSetupService } from './ncTypeSetup.service';
import { NcTypeSetupDomain } from './ncTypeSetup.domain';
import { NcTypeSetupCommonController } from './ncTypeSetupCommonController';
import { NcTypeExtDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeExtDTO.model';
import { NcTypeHistDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeHistDTO.model';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { LocalizationService } from 'src/sm_client/app/common/localizationService/localizationService';
import { LocalizationServiceType } from 'src/sm_client/app/common/localizationService/localizationService.type';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';

@Component({
	selector: 'nc-type-setup',
    templateUrl: './ncTypeSetup.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        TipAttachmentBarComponent
    ],    
  })
export class NcTypeSetup extends NcTypeSetupCommonController implements OnInit, OnDestroy {
    ncTypeSetupDomain: NcTypeSetupDomain;
    navigationService: NavigationService;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    useHistory: boolean | null;
    domain: NcTypeSetupDomain;
    typeHist: NcTypeHistDTO;

    constructor(public ncTypeSetupService: NcTypeSetupService, ncTypeSetupDomain: NcTypeSetupDomain, tipSharedService: TipSharedService, router: Router) {
        super("ncTypeSetup", ncTypeSetupService, ncTypeSetupDomain, tipSharedService, router);
        this.domain = ncTypeSetupDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // Removed UI-Router reference - replaced with NavigationService
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        this.useHistory = false;
        this.domain.allAttachmentBars = [];
        this.domain.accessType = this.userData.menuAccessMap?.NCfrmNcType372?.accessType;
        this.getNcProcessReportTypeList();
        this.loadPopupCodeSetupData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        super.activate();
        if (!this.navigationService.getCurrentState().name.includes('app.nctypesetup.nctypesetupuiconfig')) {
            this.domain.localizationService = this.createLocalizationService(this.angularDataService);
            this.domain.localizationService.initialize(true);
        }
    }

    createLocalizationService(angularDataService) {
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

    focusIntegrationModuleField(id) {
        if (this.navigationService.getCurrentState().name == 'app.nctypesetup.nctypesetupintegration.module') {
            setTimeout(() => {
                this.doFocus(id);
            }, 100);
        } else {
            this.router.navigate([this.convertStateToRoute('app.nctypesetup.nctypesetupintegration.module')], { queryParams: { "focusId": id } });
        }
    }

    saveAllChanges() {
        let languageUpdatePromise = Promise.resolve(!this.domain.saveDataDisable);
        if (this.isLanguageEdited()) {
            languageUpdatePromise = this.domain.localizationService?.saveChanges();
        }
        if (!this.domain.saveDataDisable) {
            languageUpdatePromise.then(moveForward => moveForward && this.saveData());
        }
        this.domain.relationDataEdited = false;
    }

    // save data
    saveData() {
        let ncTypeReq: NcTypeExtDTO;

        if ( !this.domain.ncType.ncTypePk) {
            if (!this.domain.ncType.typeCode || this.domain.ncType.typeCode.length < 2) {
                let warningMessage = this.getVariMessage('PLEASE_ENTER_VALID_NC_TYPE');
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(()=>{
                    setTimeout(() => {
                        this.doFocus("ncTypeFld");
                    }, 300 );
                });
                return;
            } else if (!this.validateDispositionForce()) {
                return;
            }
            ncTypeReq = this.domain.ncType;
            ncTypeReq.ncTypePk = this.domain.ncType.ncTypePk ? this.domain.ncType.ncTypePk : 0;
        } else {
            if (!this.validateDispositionForce()) {
                return;
            }
            ncTypeReq = {};
            ncTypeReq["ncTypePk"] = this.domain.ncType.ncTypePk ? this.domain.ncType.ncTypePk : 0;
            ncTypeReq["typeCode"] = this.domain.ncType.typeCode;
            ncTypeReq["typeRev"] = this.domain.ncType.typeRev;
            ncTypeReq["businessUnit"] = this.domain.ncType.businessUnit;

            ncTypeReq["notiTempltWarnUser"] = this.domain.ncType.notiTempltWarnUser;
            ncTypeReq["notiTempltEscalation"] = this.domain.ncType.notiTempltEscalation;
            ncTypeReq["notiTempltAssigned"] = this.domain.ncType.notiTempltAssigned;
            ncTypeReq["notiTempltApproved"] = this.domain.ncType.notiTempltApproved;
            ncTypeReq["notiTempltTaskCompleted"] = this.domain.ncType.notiTempltTaskCompleted;
            ncTypeReq["notiTempltReassigned"] = this.domain.ncType.notiTempltReassigned;
            ncTypeReq["useEmailForNc"] = this.domain.ncType.useEmailForNc;

            for (let prop in this.domain.ncType) {
                ncTypeReq[prop] = this.domain.ncType[prop];
            }
        }
        if (!this.checkValidityBeforeSaving()) {
            return;
        }
        ncTypeReq["gageValidate"] = this.domain.ncType.activateGtFieldSection == "F" ? "O" : this.domain.ncType.gageValidate;
        ncTypeReq["gtCommRefValidate"] = this.domain.ncType.activateGtFieldSection == "F" ? "O" : this.domain.ncType.gtCommRefValidate;

        if (ncTypeReq.invokeTraceControl != 'N' && ncTypeReq.promptForTraceability != 'T') {
            let warningMessage = this.getVariMessage('TRACEABILITY_PROMPT_REQUIRED_WHEN_ITEM_MASTER_TRACEABILITY_ENABLED');
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(()=>{
                setTimeout(() => {
                    this.focusIntegrationModuleField('promptForTraceability');
                });
            });
            return;
        }

        this.setCommentTextInReqObj(ncTypeReq);

        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBars).then(() => {
            let params = {
                "ncType":        ncTypeReq,
                "newNcType":     ncTypeReq.ncTypePk ? false : true,
                "historyRecord": (ncTypeReq.ncTypePk == 0 && ncTypeReq.typeRev > 0) ? true : false,
                "useHistory":    this.useHistory
            };
            this.ncTypeSetupService.saveOrUpdateNcType(params).subscribe(data =>{
                let warningMessage = "";
                if (data.message == "NC_TYPE_EXIST") {
                    warningMessage = this.vari[0].NC_TYPE_EXIST;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.message == "NC_TYPE_HIST_EXIST") {
                    warningMessage = this.getVariMessage('NC_TYPE_HIST_EXIST');
                    this.typeHist = data.ncTypeHist;
                    this.domain.ncType.typeRev = this.typeHist.typeRev;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.setHistoryToData();
                        } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                            this.saveData();
                        }
                    });
                } else if (data.message == "PLEASE_ENTER_VALID_DISPOSITION") {
                    warningMessage = this.vari[0].PLEASE_ENTER_VALID_DISPOSITION;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(()=>{
                        this.router.navigate([this.convertStateToRoute('app.nctypesetup.nctypesetupcodeusage.general')]);
                    });
                } else if (data.message) {
                    warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.ncType) {
                        this.updateDmWhereUsedList();
                        this.useHistory = false;
                        this.domain.ncType = data.ncType;
                        this.domain.ncType.isCommentRevised = "F";
                        this.domain.ncType.isAttachmentModified = "F";
                        this.domain.ncType.commentText = "";
                        this.domain.originalNcType = lodash.cloneDeep(this.domain.ncType);
                        if ( !params.newNcType ) {
                            this.domain.ncTypeListGridData[this.domain.currentRecordIndex] = data.ncType;
                            let rowIndex = this.domain.ncTypeGridResults.findIndex(rec => rec.typeCode == data.ncType.typeCode);
                            if ( rowIndex > -1 ) {
                                this.domain.ncTypeGridResults[rowIndex] = data.ncType;
                            }
                        }
                        //Commenting code for issue- 2361649 When adding a new NC Type in a CBU, the record displays as duplicated on the grid.
                        // else {
                        //     this.domain.ncTypeListGridData.push( data.ncType );
                        //     this.domain.currentRecordIndex = this.domain.ncTypeListGridData.length - 1;
                        // }
                        this.updateNcTypeGridData(params.newNcType);
                        this.domain.createNewDisable = false;
                        this.domain.deleteDisable = false;
                        this.domain.saveDataDisable = true;
                        this.domain.dispatchEvent('SAVE_CONFIGURATION');
                    }
                }
            });
        });
    }

    updateNcTypeGridData( newNcType ) {
		if ( !newNcType  ) {
			if (this.domain.ncTypeListGridData && this.domain.ncTypeListGridData.length > 0) {
				let rowIndex = this.domain.ncTypeListGridData.findIndex(item => item.ncTypePk == this.domain.ncType.ncTypePk );
				if (rowIndex != -1) {
					this.domain.ncTypeListGridData[rowIndex] = this.domain.ncType;
				}
			}
			if (this.domain.ncTypeGridResults && this.domain.ncTypeGridResults.length > 0) {
				let rowIndex = this.domain.ncTypeGridResults.findIndex(item => item.ncTypePk == this.domain.ncType.ncTypePk);
				if (rowIndex != -1) {
					this.domain.ncTypeGridResults[rowIndex] = this.domain.ncType;
				}
			}
		} else {
			this.domain.ncTypeListGridData.push(this.domain.ncType);
			this.domain.ncTypeGridResults.push(this.domain.ncType);
            this.domain.currentRecordIndex = this.domain.ncTypeListGridData.length - 1;
		}
	}

    cancelData() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBars).then(() => {
            this.domain.resetNcType(this.userData);
            this.domain.localizationService?.cancelChanges();
            this.domain.dispatchEvent('CANCEL_DATA');
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = false;
            if (this.navigationService.getCurrentState().name.includes('uiconfig')) {
                this.domain.dispatchEvent('RECORD_CHANGED');
            }
        });
    }

    createNewNcType() {
        this.domain.setDefaults(this.userData);
        this.dataModified();
        this.router.navigate([this.convertStateToRoute('app.nctypesetup.nctypesetupactivation.general')], { queryParams: { "focus": "ncTypeFld" }, skipLocationChange: false });
    }

    deleteRecord() {
        if (this.domain.ncType && this.domain.ncType.ncTypePk > 0) {
            let warningMessage = this.getVariMessage('DELETE_TYPE_WITH_RELATIONS_CONFIRM');
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteNcType();
                }
            });
        }
    }

    deleteNcType() {
        let params = {
            "businessUnit": this.domain.ncType.businessUnit,
            "typeCode":     this.domain.ncType.typeCode,
        };
        this.ncTypeSetupService.deleteNcType(params).subscribe(data =>{
            if (data.message) {
                let warningMessage = "";
                if (data.message == "NC_TYPE_NOT_FOUND") {
                    warningMessage = this.vari[0][data.message];
                } else if (data.message.includes("NC_TYPE:")) {
                    warningMessage = this.vari[0].NC_TYPE_IS_CHILD_DOC_TYPE;
                    warningMessage = warningMessage.replace( "%1%", data.message );
                    warningMessage = warningMessage.replace( "NC_TYPE:", "" );
                } else {
                    warningMessage = data.message;
                }
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if ( this.domain.ncTypeListGridData && this.domain.ncTypeListGridData.length > 0 ) {
                    let rowIndex = this.domain.ncTypeListGridData.indexOf( this.domain.ncType );
                    if ( rowIndex > -1 ) {
                        this.domain.ncTypeListGridData.splice( rowIndex, 1 );
                    }
					this.domain.ncTypeListGridData = [];
                    this.router.navigate([this.convertStateToRoute('app.nctypesetup.nctypesetupnctypelist')], { queryParams: {} });
                }
            }
        });
    }

    prevRecord() {
        if (this.domain.ncTypeGridResults && this.domain.ncTypeGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.ncTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.ncTypeGridResults && this.domain.ncTypeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.ncTypeGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.ncTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.ncTypeGridResults && this.domain.ncTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.ncTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.ncTypeGridResults && this.domain.ncTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.ncTypeGridResults.length - 1;
            this.setRecord(this.domain.ncTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.ncType = record;
        this.domain.originalNcType = lodash.cloneDeep(this.domain.ncType);
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.ncTypeGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.ncTypeGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.ncTypeGridResults.length - 1 ) ) ? true : false;
    }

    getNcProcessReportTypeList() {
        if (this.domain.ncType && this.domain.ncType.typeCode) {
            let params = {
                "businessUnit": this.domain.ncType.businessUnit
            };
            if (this.showChildBUCheckBox()) {
                params["queryLbu"] = true;
            }
            this.ncTypeSetupService.getNcProcessReportTypeRecordsList(params).subscribe(data =>{
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.processReportList = data.processReportList ? data.processReportList :  [];
                }
            });
        }
    }

    setHistoryToData() {
        this.useHistory = true;
        this.saveData();
    }

    removeHeadAndBodyTagsFromHTML ( memoText ) {
        if (memoText) {
            let htmlText = memoText;
            // TODO: Fix hlog usage - $log.info( 'Original text :' + htmlText );
            let wrapped = $( "<div>" + htmlText + "</div>" );
            wrapped.find( "meta" ).remove();
            wrapped.find( "title" ).remove();
            memoText = wrapped.html();
            // TODO: Fix hlog usage - $log.info( 'Modified text with Head and Body removed :' + memoText );
            return memoText;
        } else {
            return memoText;
        }
    }

    setCommentTextInReqObj(ncTypeReq) {
        ncTypeReq.isCommentRevised = this.domain.ncType.isCommentRevised ? this.domain.ncType.isCommentRevised : "F";
        if (this.domain.ncType && this.domain.ncType.isCommentRevised == "T") {
            ncTypeReq.commentText = this.removeHeadAndBodyTagsFromHTML(this.domain.ncType.commentText);
        }
    }

    validateDispositionForce() {
        if (this.domain.ncType.fillDisNew == "T" || this.domain.ncType.fillDisWpd == "T" ||
            this.domain.ncType.fillDisSpr == "T" || this.domain.ncType.fillDisWd == "T") {
            return true;
        }
        this.showWarningMessage('DISPOSITION_CODE_REQUIRED').then(() => {
            this.router.navigate([this.convertStateToRoute('app.nctypesetup.nctypesetupcodeusage.force')]);
        });
        return false;
    }

    showWarningMessage(msg) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    updateDmWhereUsedList(): void {
        this.domain.allAttachmentBars.forEach(att => {
            att.settings.prevAttachGrp = att.settings.attachmentGrp;
            att.settings.attachmentGrp = this.domain.ncType.attachmentGrp;
            att.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(this.domain.ncType.typeCode,
                null, null, "Type Comments", null);
        });
        TipAttachmentBarComponent.updateDmWhereUsedList(this.domain.allAttachmentBars);
    }

    loadPopupCodeSetupData(): void {
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.ncTypeSetupService.getPopupCodeSetupData(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('popupCodeSetupData: ', data);
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.popupCodeSetupData = data;
                }
            });
    }

    checkValidityBeforeSaving() {
        if (this.domain.ncType.activateGtFieldSection === 'T' && this.domain.ncType.appliesToGt === 'F') {
            this.showWarningMessage('TYPE_INTEGRATION_MUST_HAVE_GENERATE_FROM_GT_ENABLED').then(() => {
                this.router.navigate([this.convertStateToRoute('app.nctypesetup.nctypesetupintegration.type')]);
            });
            return false;
        }
        return true;
    }

    /**
     * Convert UI-Router state names to Angular Router paths
     * Converts dots to slashes following the directive pattern
     */
    protected convertStateToRoute(stateName: string): string {
        if (!stateName) return '';
        
        // Convert dots to slashes and ensure it starts with /
        return stateName.replace(/\./g, '/').replace(/^(?!\/)/, '/');
    }
}
