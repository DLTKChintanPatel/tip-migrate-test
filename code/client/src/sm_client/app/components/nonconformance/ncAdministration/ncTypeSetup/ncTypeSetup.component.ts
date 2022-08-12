// LINT_TAG 703862EFD8F68D6DEA56848364A10F243326698FA60871CA1775FC86604C59C2
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { UIRouter } from '@uirouter/angular';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NcTypeSetupService } from './ncTypeSetup.service';
import { NcTypeSetupDomain } from './ncTypeSetup.domain';
import { NcTypeSetupCommonController } from './ncTypeSetupCommonController';
import { NcTypeExtDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeExtDTO.model';
import { NcTypeHistDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeHistDTO.model';

// import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../../utils/dateUtils';
// import { isObjectNullOrEmpty, isNullOrEmpty } from '../../../../../utils/objectUtils';
import { LocalizationService } from 'src/sm_client/app/common/localizationServiceAngular/localizationService';
import { LocalizationServiceType } from 'src/sm_client/app/common/localizationServiceAngular/localizationService.type';

@Component({
	selector: 'nc-type-setup',
    templateUrl: './ncTypeSetup.html'
  })
export class NcTypeSetup extends NcTypeSetupCommonController implements OnInit, OnDestroy {
    ncTypeSetupDomain: NcTypeSetupDomain;
    uiRouter: UIRouter;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    useHistory: boolean | null;
    domain: NcTypeSetupDomain;
    dataService: DataService;
    typeHist: NcTypeHistDTO;

    constructor(public ncTypeSetupService: NcTypeSetupService, ncTypeSetupDomain: NcTypeSetupDomain, 
            uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("ncTypeSetup", ncTypeSetupService, ncTypeSetupDomain, uiRouter, tipSharedService);
        this.domain = ncTypeSetupDomain;
        this.dataService = tipSharedService.dataService;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        // this.activate();
        // this.hasSavedAttachmentBars = false;
        // this.setScreenReadOnly();
        
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.useHistory = false;
        this.domain.allAttachmentBarSettings = [];

        // if ( !this.vari ) {
        //     this.initLanguage( $timeout );
        // }

        this.getNcProcessReportTypeList();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }


// class NcTypeSetupController extends ComponentController {
//     constructor ( name, dataService, nctypesetupdomain, nctypesetupservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
//         super( name, dataService, $state, $q, $scope );
//         this.ncState = $state;
//         this.domain = nctypesetupdomain;
//         this.nctypesetupservice = nctypesetupservice;
//         this.dataService = dataService;
//         this.ncscope = $scope;
//         this.Scope = $scope.vm;
//         this.messageDialogBoxService = messageDialogBoxService;
//         this.userData = this.dataService.getUser().getUserData();
//         this.vari = this.dataService.returnLanguage();
//         this.useHistory = false;
//         this.domain.allAttachmentBarSettings = [];

//         if ( !this.vari ) {
//             this.initLanguage( $timeout );
//         }

//         $scope.$on( 'tip:logout', () => {
//             $log.info( "ncCauseCorrective tip:logout" );
//             this.removeOrAddListeners( false );
//             var doLogout = this.cleanup( "tip:logout" );
//             if ( angular.isUndefined( doLogout ) ) {
//                 doLogout = true;
//             }
//             if ( doLogout ) {
//                 this.logout( true );
//             } else {
//                 this.springlogout();
//             }
//         } );

//         this.getNcProcessReportTypeList();
//     }

    focusIntegrationModuleField(id) {
        if (this.uiRouter.globals.current.name == 'app.nctypesetup.nctypesetupintegration.module') {
            setTimeout(() => {
                this.doFocus(id);
            }, 100);
        } else {
            this.uiRouter.stateService.go('app.nctypesetup.nctypesetupintegration.module', { "focusId": id });
        }
    }

    saveAllChanges() {
        let languageUpdatePromise = Promise.resolve(!this.domain.saveDataDisable);
        if (this.isLanguageEdited()) {
            languageUpdatePromise = this.domain.localizationService.saveChanges();
        }
        if (!this.domain.saveDataDisable) {
            languageUpdatePromise.then(moveForward => moveForward && this.saveData());
        }
    }

    // save data
    saveData() {
        let ncTypeReq: NcTypeExtDTO;
        this.setCommentTextInReqObj(ncTypeReq);
        // this.ncscope.$broadcast('SAVE_DATA');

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
            ncTypeReq.ncTypePk = this.domain.ncType.ncTypePk ? this.domain.ncType.ncTypePk : 0;
            ncTypeReq.typeCode = this.domain.ncType.typeCode;
            ncTypeReq.typeRev = this.domain.ncType.typeRev;
            ncTypeReq.businessUnit = this.domain.ncType.businessUnit;

            ncTypeReq.notiTempltWarnUser = this.domain.ncType.notiTempltWarnUser;
            ncTypeReq.notiTempltEscalation = this.domain.ncType.notiTempltEscalation;
            ncTypeReq.notiTempltAssigned = this.domain.ncType.notiTempltAssigned;
            ncTypeReq.notiTempltApproved = this.domain.ncType.notiTempltApproved;
            ncTypeReq.notiTempltTaskCompleted = this.domain.ncType.notiTempltTaskCompleted;
            ncTypeReq.notiTempltReassigned = this.domain.ncType.notiTempltReassigned;
            ncTypeReq.useEmailForNc = this.domain.ncType.useEmailForNc;

            for (var prop in this.domain.ncType) {
                //if (this.domain.ncType[prop] != this.domain.originalNcType[prop] ) {
                ncTypeReq[prop] = this.domain.ncType[prop];
                // }
            }
        }

        if (ncTypeReq.invokeTraceControl != 'N' && ncTypeReq.promptForTraceability != 'T') {
            let warningMessage = this.getVariMessage('TRACEABILITY_PROMPT_REQUIRED_WHEN_ITEM_MASTER_TRACEABILITY_ENABLED');
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(()=>{
                setTimeout(() => {
                    this.focusIntegrationModuleField('promptForTraceability');
                });
            });
            return;
        }

        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            // TWJ-3786
            // ncTypeReq.productSubGroupValidate = ncTypeReq.productSubGroupValidate;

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
                        this.uiRouter.stateService.go('app.nctypesetup.nctypesetupcodeusage.general');
                    });
                } else if (data.message) {
                    warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.ncType) {
                        this.useHistory = false;
                        this.domain.ncType = data.ncType;
                        this.domain.ncType.isCommentRevised = "F";
                        this.domain.ncType.isAttachmentModified = "F";
                        this.domain.ncType.commentText = "";
                        this.domain.originalNcType = lodash.cloneDeep(this.domain.ncType);
                        if ( !params.newNcType ) {
                            this.domain.ncTypeListGridData[this.domain.currentRecordIndex] = data.ncType;
                        } else {
                            this.domain.ncTypeListGridData.push( data.ncType );
                            this.domain.currentRecordIndex = this.domain.ncTypeListGridData.length - 1;
                        }
                        this.domain.createNewDisable = false;
                        this.domain.deleteDisable = false;
                        this.domain.saveDataDisable = true;
                        this.domain.dispatchEvent('SAVE_CONFIGURATION');
                    }
                }
            });
        });
    }

    cancelData() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.resetNcType(this.userData);
            this.domain.localizationService.cancelChanges();
            this.domain.dispatchEvent('CANCEL_DATA');
        });
    }

    createNewNcType() {
        this.domain.setDefaults(this.userData);
        this.dataModified();
        this.uiRouter.stateService.go( 'app.nctypesetup.nctypesetupactivation.general', { "focus": "ncTypeFld" }, { "reload": 'app.nctypesetup.nctypesetupactivation.general' });
    }

    deleteRecord() {
        if (this.domain.ncType && this.domain.ncType.ncTypePk > 0) {
            let warningMessage = this.getVariMessage('DELETE_RECORD_CONFIRM');
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteNcType();
                }
            });
        }
    }

    deleteNcType() {
        // this.ncscope.$broadcast('DELETE_NC_TYPE');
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
                    this.domain.ncType = null;
                    this.uiRouter.stateService.go( 'app.nctypesetup.nctypesetupnctypelist', {}, { "reload": 'app.nctypesetup.nctypesetupnctypelist' });
                }
            }
        });
    }

    prevRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridData.length - 1;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.ncType = record;
        this.domain.originalNcType = lodash.cloneDeep(this.domain.ncType);
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }

    dataModified() {
        this.domain.saveDataDisable = false;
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

    isNcTypeModuleViewOnly() {
        if (this.domain.ncType.ncTypePk != 0 && this.domain.saveDataDisable == true) {
            if (this.domain.accessType != "E" || this.domain.ncType.businessUnit != this.userData.businessUnit) {
                this.domain.screenIsViewOnly = true;
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
                this.domain.saveDataDisable = true;
                return true;
            } else {
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
                this.domain.saveDataDisable = true;
                this.domain.screenIsViewOnly = false;
                return false;
            }
        } else {
            this.domain.screenIsViewOnly = false;
            return false;
        }
    }

    removeHeadAndBodyTagsFromHTML ( memoText ) {
        if (memoText) {
            let htmlText = memoText;
            $log.info( 'Original text :' + htmlText );
            let wrapped = $( "<div>" + htmlText + "</div>" );
            wrapped.find( "meta" ).remove();
            wrapped.find( "title" ).remove();
            memoText = wrapped.html();
            $log.info( 'Modified text with Head and Body removed :' + memoText );
            return memoText;
        } else {
            return memoText;
        }
    }

    setCommentTextInReqObj(ncTypeReq) {
        ncTypeReq.isCommentRevised = this.domain.ncType.isCommentRevised;
        if (this.domain.ncType && this.domain.ncType.isCommentRevised == "T") {
            ncTypeReq.commentText = this.removeHeadAndBodyTagsFromHTML(this.domain.ncType.commentText);
        }
    }

    checkGoingIsTotallyNewState (event?) {
        if (event?.goingToState?.include("app.nctypesetup")) {
            return true;
        }
        // let goingToState = super.getGoingToState();
        // if ( !goingToState.includes("app.nctypesetup")) {
        //     return true;
        // }
        return false;
    }

    validateDispositionForce() {
        if (this.domain.ncType.fillDisNew == "T" || this.domain.ncType.fillDisWpd == "T" ||
            this.domain.ncType.fillDisSpr == "T" || this.domain.ncType.fillDisWd == "T") {
            return true;
        }
        this.showWarningMessage('DISPOSITION_CODE_REQUIRED').then(() => {
            this.uiRouter.stateService.go( 'app.nctypesetup.nctypesetupcodeusage.force');
        });
        return false;
    }

    isLanguageEdited() {
        return this.domain.localizationService.edited;
    }

    showWarningMessage(msg) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }
}
