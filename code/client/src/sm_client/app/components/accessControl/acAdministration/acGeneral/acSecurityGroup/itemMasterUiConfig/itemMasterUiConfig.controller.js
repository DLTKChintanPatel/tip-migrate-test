// LINT_TAG B83C0047812D3A41060769112F1E59DD5AD2AA23673F2008AFECB168EF3C399F
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import acSecurityGroupController from '../acSecurityGroup.controller';

class ItemMasterUiConfigController extends acSecurityGroupController {
    constructor ( name, dataService, nctypesetupdomain, nctypesetupservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( name, dataService, $state, $q, $scope );
        this.ncState = $state;
        this.domain = nctypesetupdomain;
        this.nctypesetupservice = nctypesetupservice;
        this.dataService = dataService;
        this.ncscope = $scope;
        this.Scope = $scope.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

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

        $scope.$on('SAVE_DATA', () => {
            this.saveData();
        });

        // this.getNcProcessReportTypeList();
    }

    // focusIntegrationModuleField(id) {
    //     if (this.$state.current.name == 'app.nctypesetup.nctypesetupintegration.module') {
    //         setTimeout(() => {
    //             $(`#${id}`).focus();
    //         }, 100);
    //     } else {
    //         this.$state.go('app.nctypesetup.nctypesetupintegration.module', { "focusId": id });
    //     }
    // }

    // save data
    saveData() {
        // let uiConfigReq = {};
        // this.setCommentTextInReqObj(uiConfigReq);
        // // this.ncscope.$broadcast('SAVE_DATA');

        if ( !this.domain.uiConfig.acItemMasterUiConfigPk) {
        // if (!this.domain.uiConfig.typeCode || this.domain.uiConfig.typeCode.length < 2) {
            //     this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_NC_TYPE;
            //     angular.element("#parentWarningMess").modal("show");
            //     this.preventWarningMessageClickOk = function() {
            //         setTimeout( function () {
            //             $("#uiConfigFld").focus();
            //         }, 300 );
            //     };
            //     return;
            // } else if (!this.validateDispositionForce()) {
            //     return;
            // }
            uiConfigReq = this.domain.uiConfig;
            uiConfigReq.acItemMasterUiConfigPk = this.domain.uiConfig.acItemMasterUiConfigPk ? this.domain.uiConfig.acItemMasterUiConfigPk : 0;
        } else {
            // if (!this.validateDispositionForce()) {
            //     return;
            // }
            uiConfigReq.acItemMasterUiConfigPk = this.domain.uiConfig.acItemMasterUiConfigPk ? this.domain.uiConfig.acItemMasterUiConfigPk : 0;
            // uiConfigReq.typeCode = this.domain.uiConfig.typeCode;
            uiConfigReq.typeRev = this.domain.uiConfig.typeRev;
            uiConfigReq.businessUnit = this.domain.uiConfig.businessUnit;

            // uiConfigReq.notiTempltWarnUser = this.domain.uiConfig.notiTempltWarnUser;
            // uiConfigReq.notiTempltEscalation = this.domain.uiConfig.notiTempltEscalation;
            // uiConfigReq.notiTempltAssigned = this.domain.uiConfig.notiTempltAssigned;
            // uiConfigReq.notiTempltApproved = this.domain.uiConfig.notiTempltApproved;
            // uiConfigReq.notiTempltTaskCompleted = this.domain.uiConfig.notiTempltTaskCompleted;
            // uiConfigReq.notiTempltReassigned = this.domain.uiConfig.notiTempltReassigned;
            // uiConfigReq.useEmailForNc = this.domain.uiConfig.useEmailForNc;

            for (var prop in this.domain.uiConfig) {
                //if (this.domain.uiConfig[prop] != this.domain.originalUiConfig[prop] ) {
                uiConfigReq[prop] = this.domain.uiConfig[prop];
                // }
            }
        }

        // if (uiConfigReq.invokeTraceControl != 'N' && uiConfigReq.promptForTraceability != 'T') {
        //     this.warningMessage = this.getVariMessage('TRACEABILITY_PROMPT_REQUIRED_WHEN_ITEM_MASTER_TRACEABILITY_ENABLED');
        //     angular.element('#parentWarningMess').modal('show');
        //     this.preventWarningMessageClickOk = () => {
        //         this.focusIntegrationModuleField('promptForTraceability');
        //     };
        //     return;
        // }

        let params = {
            "uiConfig":      uiConfigReq,
            "newUiConfig":   uiConfigReq.acItemMasterUiConfigPk ? false : true,
            "historyRecord": (uiConfigReq.acItemMasterUiConfigPk == 0 && uiConfigReq.typeRev > 0) ? true : false,
            "useHistory":    this.useHistory
        };
        this.dataService.saveOrUpdateUiConfig(params).then(data =>{
            if (data.data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK));
                return;
            // if (data.data.message == "NC_TYPE_EXIST") {
            //     this.warningMessage = this.vari[0].NC_TYPE_EXIST;
            //     angular.element("#parentWarningMess").modal("show");
            //     this.preventWarningMessageClickOk = null;
            // } else if (data.data.message == "NC_TYPE_HIST_EXIST") {
            //     this.warningYesNoMessage = this.vari[0].NC_TYPE_HIST_EXIST;
            //     angular.element("#warningMessYesNo").modal("show");
            //     this.typeHist = data.data.uiConfigHist;
            //     this.domain.uiConfig.typeRev = this.typeHist.typeRev;
            //     this.clickWarningYes = this.setHistoryToData;
            //     this.clickWarningNo = this.saveData;
            // } else if (data.data.message) {
            //     this.warningMessage = data.data.message;
            //     angular.element("#parentWarningMess").modal("show");
            //     this.preventWarningMessageClickOk = null;
            } else {
                if (data.data.uiConfig) {
                    // this.useHistory = false;
                    this.domain.uiConfig = data.data.uiConfig;
                    // this.domain.uiConfig.isCommentRevised = "F";
                    // this.domain.uiConfig.isAttachmentModified = "F";
                    // this.domain.uiConfig.commentText = "";
                    this.domain.originalUiConfig = angular.copy(this.domain.uiConfig);
                    // if ( !params.newUiConfig ) {
                    //     this.domain.uiConfigListGridData[this.domain.currentRecordIndex] = data.data.uiConfig;
                    // } else {
                    //     this.domain.uiConfigListGridData.push( data.data.uiConfig );
                    //     this.domain.currentRecordIndex = this.domain.uiConfigListGridData.length - 1;
                    // }
                    this.domain.createNewDisable = false;
                    this.domain.deleteDisable = false;
                    this.domain.saveDataDisable = true;
                    this.ncscope.$broadcast('SAVE_CONFIGURATION');
                }
            }
        });
    }

    cancelData() {
        this.domain.resetUiConfig(this.userData);
        this.ncscope.$broadcast('CANCEL_DATA');
    }

    // createNewUiConfig() {
    //     this.domain.setDefaults(this.userData);
    //     this.dataModified();
    //     this.$state.go( 'app.nctypesetup.nctypesetupactivation.general', { "focus": "uiConfigFld" }, { "reload": 'app.nctypesetup.nctypesetupactivation.general' });
    // }

    deleteRecord() {
        if (this.domain.uiConfig && this.domain.uiConfig.acItemMasterUiConfigPk > 0) {
            this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            angular.element( "#warningMessYesNo" ).modal( "show" );
            this.clickWarningYes = this.deleteUiConfig;
            this.clickWarningNo = null;
        }
    }

    // deleteUiConfig() {
    //     // this.ncscope.$broadcast('DELETE_NC_TYPE');
    //     let params = {
    //         "businessUnit": this.domain.uiConfig.businessUnit,
    //         "typeCode":     this.domain.uiConfig.typeCode,
    //     };
    //     this.dataService.deleteUiConfig(params).then(data =>{
    //         if (data.data.message) {
    //             if (data.data.message == "NC_TYPE_NOT_FOUND") {
    //                 this.warningMessage = this.vari[0][data.data.message];
    //             } else if (data.data.message.includes("NC_TYPE:")) {
    //                 this.warningMessage = this.vari[0].NC_TYPE_IS_CHILD_DOC_TYPE;
    //                 this.warningMessage = this.warningMessage.replace( "%1%", data.data.message );
    //                 this.warningMessage = this.warningMessage.replace( "NC_TYPE:", "" );
    //             } else {
    //                 this.warningMessage = data.data.message;
    //             }
    //             angular.element("#parentWarningMess").modal("show");
    //             this.preventWarningMessageClickOk = null;
    //         } else {
    //             if ( this.domain.uiConfigListGridData && this.domain.uiConfigListGridData.length > 0 ) {
    //                 let rowIndex = this.domain.uiConfigListGridData.indexOf( this.domain.uiConfig );
    //                 if ( rowIndex > -1 ) {
    //                     this.domain.uiConfigListGridData.splice( rowIndex, 1 );
    //                 }
    //                 this.domain.uiConfig = null;
    //                 this.$state.go( 'app.nctypesetup.nctypesetupnctypelist', {}, { "reload": 'app.nctypesetup.nctypesetupnctypelist' });
    //             }
    //         }
    //     });
    // }

    // prevRecord() {
    //     if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex > 0) {
    //         this.domain.currentRecordIndex--;
    //         this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
    //     }
    // }

    // nextRecord() {
    //     if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridData.length - 1) {
    //         this.domain.currentRecordIndex++;
    //         this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
    //     }
    // }

    // firstRecord() {
    //     if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
    //         this.domain.currentRecordIndex = 0;
    //         this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
    //     }
    // }

    // lastRecord() {
    //     if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
    //         this.domain.currentRecordIndex = this.domain.originalGridData.length - 1;
    //         this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
    //     }
    // }

    setRecord(record) {
        this.domain.uiConfig = record;
        this.domain.uiConfigOriginal = angular.copy(this.domain.uiConfig);
        this.domain.originalUiConfig = angular.copy(this.domain.uiConfig);
        this.ncscope.$broadcast('RECORD_CHANGED');
    }

    // allowPrev () {
    //     return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    // }

    // allowNext () {
    //     return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    // }

    dataModified() {
        this.domain.saveDataDisable = false;
    }

    // getNcProcessReportTypeList() {
    //     if (this.domain.uiConfig && this.domain.uiConfig.typeCode) {
    //         let params = {
    //             "businessUnit": this.domain.uiConfig.businessUnit
    //         };
    //         this.dataService.getNcProcessReportTypeRecordsList(params).then(data =>{
    //             if (data.data.message) {
    //                 this.warningMessage = data.data.message;
    //                 angular.element( "#parentWarningMess" ).modal( "show" );
    //                 this.preventWarningMessageClickOk = null;
    //             } else {
    //                 this.domain.processReportList = data.data.processReportList ? data.data.processReportList :  [];
    //             }
    //         });
    //     }
    // }

    // setHistoryToData() {
    //     this.useHistory = true;
    //     this.saveData();
    // }

    // isUiConfigModuleViewOnly() {
    //     if (this.domain.uiConfig.acItemMasterUiConfigPk != 0 && this.domain.saveDataDisable == true) {
    //         if (this.domain.accessType != "E" || this.domain.uiConfig.businessUnit != this.userData.businessUnit) {
    //             this.domain.screenIsViewOnly = true;
    //             this.domain.createNewDisable = true;
    //             this.domain.deleteDisable = true;
    //             this.domain.saveDataDisable = true;
    //             return true;
    //         } else {
    //             this.domain.createNewDisable = false;
    //             this.domain.deleteDisable = false;
    //             this.domain.saveDataDisable = true;
    //             this.domain.screenIsViewOnly = false;
    //             return false;
    //         }
    //     } else {
    //         this.domain.screenIsViewOnly = false;
    //         return false;
    //     }
    // }

    // removeHeadAndBodyTagsFromHTML ( memoText ) {
    //     if (memoText) {
    //         let htmlText = memoText;
    //         $log.info( 'Original text :' + htmlText );
    //         let wrapped = $( "<div>" + htmlText + "</div>" );
    //         wrapped.find( "meta" ).remove();
    //         wrapped.find( "title" ).remove();
    //         memoText = wrapped.html();
    //         $log.info( 'Modified text with Head and Body removed :' + memoText );
    //         return memoText;
    //     } else {
    //         return memoText;
    //     }
    // }

    // setCommentTextInReqObj(uiConfigReq) {
    //     uiConfigReq.isCommentRevised = this.domain.uiConfig.isCommentRevised;
    //     if (this.domain.uiConfig && this.domain.uiConfig.isCommentRevised == "T") {
    //         uiConfigReq.commentText = this.removeHeadAndBodyTagsFromHTML(this.domain.uiConfig.commentText);
    //     }
    // }

    // checkGoingIsTotallyNewState () {
    //     let goingToState = super.getGoingToState();
    //     if ( !goingToState.includes("app.nctypesetup")) {
    //         return true;
    //     }
    //     return false;
    // }

    // validateDispositionForce() {
    //     if (this.domain.uiConfig.fillDisNew == "T" || this.domain.uiConfig.fillDisWpd == "T" ||
    //         this.domain.uiConfig.fillDisSpr == "T" || this.domain.uiConfig.fillDisWd == "T") {
    //         return true;
    //     }
    //     this.warningMessage = this.vari[0].DISPOSITION_CODE_REQUIRED;
    //     angular.element("#parentWarningMess").modal("show");
    //     this.preventWarningMessageClickOk = function() {
    //         this.$state.go( 'app.nctypesetup.nctypesetupcodeusage.force');
    //     };
    //     return false;
    // }
}

export default ItemMasterUiConfigController;
