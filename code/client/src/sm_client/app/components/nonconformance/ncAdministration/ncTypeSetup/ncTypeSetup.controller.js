// LINT_TAG 500C3D342D9244C2E6F21AD1E8B93FD2AF3BFD098A03E233C9D0F708994C29AB
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../components.controller';
import GridController from '../../../grid/grid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';

class NcTypeSetupController extends ComponentController {
    constructor ( name, dataService, nctypesetupdomain, nctypesetupservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( name, dataService, $state, $q, $scope );
        this.ncState = $state;
        this.domain = nctypesetupdomain;
        this.nctypesetupservice = nctypesetupservice;
        this.dataService = dataService;
        this.ncscope = $scope;
        this.Scope = $scope.vm;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.useHistory = false;
        this.domain.allAttachmentBarSettings = [];

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
        this.validateUnAuthorizedAccess("NCfrmNcType372");

        $scope.$on( 'tip:logout', () => {
            $log.info( "ncCauseCorrective tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );

        this.getNcProcessReportTypeList();
    }

    focusIntegrationModuleField(id) {
        if (this.$state.current.name == 'app.nctypesetup.nctypesetupintegration.module') {
            setTimeout(() => {
                $(`#${id}`).focus();
            }, 100);
        } else {
            this.$state.go('app.nctypesetup.nctypesetupintegration.module', { "focusId": id });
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
        let ncTypeReq = {};
        this.setCommentTextInReqObj(ncTypeReq);
        // this.ncscope.$broadcast('SAVE_DATA');

        if ( !this.domain.ncType.ncTypePk) {
            if (!this.domain.ncType.typeCode || this.domain.ncType.typeCode.length < 2) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_NC_TYPE;
                angular.element("#parentWarningMess").modal("show");
                this.preventWarningMessageClickOk = function() {
                    setTimeout( function () {
                        $("#ncTypeFld").focus();
                    }, 300 );
                };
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
            this.warningMessage = this.getVariMessage('TRACEABILITY_PROMPT_REQUIRED_WHEN_ITEM_MASTER_TRACEABILITY_ENABLED');
            angular.element('#parentWarningMess').modal('show');
            this.preventWarningMessageClickOk = () => {
                this.focusIntegrationModuleField('promptForTraceability');
            };
            return;
        }

        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            // TWJ-3786
            ncTypeReq.productSubGroupValidate = ncTypeReq.productSubgroupValidate || ncTypeReq.productSubGroupValidate;

            let params = {
                "ncType":        ncTypeReq,
                "newNcType":     ncTypeReq.ncTypePk ? false : true,
                "historyRecord": (ncTypeReq.ncTypePk == 0 && ncTypeReq.typeRev > 0) ? true : false,
                "useHistory":    this.useHistory
            };
            this.dataService.saveOrUpdateNcType(params).then(data =>{
                if (data.data.message == "NC_TYPE_EXIST") {
                    this.warningMessage = this.vari[0].NC_TYPE_EXIST;
                    angular.element("#parentWarningMess").modal("show");
                    this.preventWarningMessageClickOk = null;
                } else if (data.data.message == "NC_TYPE_HIST_EXIST") {
                    this.warningYesNoMessage = this.vari[0].NC_TYPE_HIST_EXIST;
                    angular.element("#warningMessYesNo").modal("show");
                    this.typeHist = data.data.ncTypeHist;
                    this.domain.ncType.typeRev = this.typeHist.typeRev;
                    this.clickWarningYes = this.setHistoryToData;
                    this.clickWarningNo = this.saveData;
                } else if (data.data.message == "PLEASE_ENTER_VALID_DISPOSITION") {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_DISPOSITION;
                    angular.element("#parentWarningMess").modal("show");
                    this.preventWarningMessageClickOk = function() {
                        this.$state.go('app.nctypesetup.nctypesetupcodeusage.general');
                    };
                } else if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element("#parentWarningMess").modal("show");
                    this.preventWarningMessageClickOk = null;
                } else {
                    if (data.data.ncType) {
                        this.useHistory = false;
                        this.domain.ncType = data.data.ncType;
                        this.domain.ncType.isCommentRevised = "F";
                        this.domain.ncType.isAttachmentModified = "F";
                        this.domain.ncType.commentText = "";
                        this.domain.originalNcType = angular.copy(this.domain.ncType);
                        if ( !params.newNcType ) {
                            this.domain.ncTypeListGridData[this.domain.currentRecordIndex] = data.data.ncType;
                        } else {
                            this.domain.ncTypeListGridData.push( data.data.ncType );
                            this.domain.currentRecordIndex = this.domain.ncTypeListGridData.length - 1;
                        }
                        this.domain.createNewDisable = false;
                        this.domain.deleteDisable = false;
                        this.domain.saveDataDisable = true;
                        this.ncscope.$broadcast('SAVE_CONFIGURATION');
                    }
                }
            });
        });
    }

    cancelData() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.resetNcType(this.userData);
            this.domain.localizationService.cancelChanges();
            this.ncscope.$broadcast('CANCEL_DATA');
        });
    }

    createNewNcType() {
        this.domain.setDefaults(this.userData);
        this.dataModified();
        this.$state.go( 'app.nctypesetup.nctypesetupactivation.general', { "focus": "ncTypeFld" }, { "reload": 'app.nctypesetup.nctypesetupactivation.general' });
    }

    deleteRecord() {
        if (this.domain.ncType && this.domain.ncType.ncTypePk > 0) {
            this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            angular.element( "#warningMessYesNo" ).modal( "show" );
            this.clickWarningYes = this.deleteNcType;
            this.clickWarningNo = null;
        }
    }

    deleteNcType() {
        // this.ncscope.$broadcast('DELETE_NC_TYPE');
        let params = {
            "businessUnit": this.domain.ncType.businessUnit,
            "typeCode":     this.domain.ncType.typeCode,
        };
        this.dataService.deleteNcType(params).then(data =>{
            if (data.data.message) {
                if (data.data.message == "NC_TYPE_NOT_FOUND") {
                    this.warningMessage = this.vari[0][data.data.message];
                } else if (data.data.message.includes("NC_TYPE:")) {
                    this.warningMessage = this.vari[0].NC_TYPE_IS_CHILD_DOC_TYPE;
                    this.warningMessage = this.warningMessage.replace( "%1%", data.data.message );
                    this.warningMessage = this.warningMessage.replace( "NC_TYPE:", "" );
                } else {
                    this.warningMessage = data.data.message;
                }
                angular.element("#parentWarningMess").modal("show");
                this.preventWarningMessageClickOk = null;
            } else {
                if ( this.domain.ncTypeListGridData && this.domain.ncTypeListGridData.length > 0 ) {
                    let rowIndex = this.domain.ncTypeListGridData.indexOf( this.domain.ncType );
                    if ( rowIndex > -1 ) {
                        this.domain.ncTypeListGridData.splice( rowIndex, 1 );
                    }
                    this.domain.ncType = null;
                    this.$state.go( 'app.nctypesetup.nctypesetupnctypelist', {}, { "reload": 'app.nctypesetup.nctypesetupnctypelist' });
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
        this.domain.ncTypeOriginal = angular.copy(this.domain.ncType);
        this.domain.originalNcType = angular.copy(this.domain.ncType);
        this.ncscope.$broadcast('RECORD_CHANGED');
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
            this.dataService.getNcProcessReportTypeRecordsList(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element( "#parentWarningMess" ).modal( "show" );
                    this.preventWarningMessageClickOk = null;
                } else {
                    this.domain.processReportList = data.data.processReportList ? data.data.processReportList :  [];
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

    checkGoingIsTotallyNewState () {
        let goingToState = super.getGoingToState();
        if ( !goingToState.includes("app.nctypesetup")) {
            return true;
        }
        return false;
    }

    validateDispositionForce() {
        if (this.domain.ncType.fillDisNew == "T" || this.domain.ncType.fillDisWpd == "T" ||
            this.domain.ncType.fillDisSpr == "T" || this.domain.ncType.fillDisWd == "T") {
            return true;
        }
        this.warningMessage = this.vari[0].DISPOSITION_CODE_REQUIRED;
        angular.element("#parentWarningMess").modal("show");
        this.preventWarningMessageClickOk = function() {
            this.$state.go( 'app.nctypesetup.nctypesetupcodeusage.force');
        };
        return false;
    }

    isLanguageEdited() {
        return this.domain.localizationService.edited;
    }

    showWarningMessage(msg) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }
}

export default NcTypeSetupController;
