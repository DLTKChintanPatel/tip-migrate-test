// LINT_TAG 5B0C8D6CA356B416A2B30A9FD6D687DB8DB64678637E1A63133CCB217CBE1B0B
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import acSecurityGroupController from '../acSecurityGroup.controller';

class ItemMasterUiConfigController extends acSecurityGroupController {
    constructor ( name, dataService, acsecuritygroupdomain, acsecuritygroupservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, itemmasteruiconfigdomain /* , itemmasteruiconfigservice */ ) {
        super(name, dataService, acsecuritygroupdomain, acsecuritygroupservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.acsecuritygroupdomain = acsecuritygroupdomain;
        this.itemmasteruiconfigdomain = itemmasteruiconfigdomain;
        // this.itemmasteruiconfigservice = itemmasteruiconfigservice;
        this.dataService = dataService;
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.itemmasteruiconfigdomain.securityGroupRecord = this.acsecuritygroupdomain.currentSelectedRecord;
        this.itemmasteruiconfigdomain.securityGroup = this.acsecuritygroupdomain.currentSelectedRecord.securityGroup;
        this.itemmasteruiconfigdomain.setUiConfig(null);
        this.itemmasteruiconfigdomain.viewOnly = this.acsecuritygroupdomain.viewOnly;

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

        $scope.$on('RECORD_CHANGED', () => {
            this.itemmasteruiconfigdomain.securityGroup = this.acsecuritygroupdomain.currentSelectedRecord.securityGroup;
            this.getUiConfig();
        });

        $scope.$on('SAVE_DATA', () => {
            this.saveData();
        });

        $scope.$on('ITEM_MASTER_UI_CONFIG_EDITED', () => {
            if (this.itemmasteruiconfigdomain.securityGroup) {
                this.dataModified();
            }
        });

        // this.getNcProcessReportTypeList();

        this.getUiConfig();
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

    getUiConfig () {
        let params = {
            "securityGroup": this.acsecuritygroupdomain.currentSelectedRecord.securityGroup
        };
        this.dataService.getItemMasterUiConfig(params).then(result => result.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.itemmasteruiconfigdomain.setUiConfig(data.itemMasterUiConfig);
                this.scope.$broadcast('UPDATE_UI_CONFIG');
            }
        });
    }

    // save data
    saveData() {
        let uiConfigReq = {};
        // this.setCommentTextInReqObj(uiConfigReq);
        // // this.scope.$broadcast('SAVE_DATA');

        if ( !this.itemmasteruiconfigdomain.uiConfig.acItemMasterUiConfigPk) {
        // if (!this.itemmasteruiconfigdomain.uiConfig.typeCode || this.itemmasteruiconfigdomain.uiConfig.typeCode.length < 2) {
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
            uiConfigReq = this.itemmasteruiconfigdomain.uiConfig;
            uiConfigReq.acItemMasterUiConfigPk = this.itemmasteruiconfigdomain.uiConfig.acItemMasterUiConfigPk ? this.itemmasteruiconfigdomain.uiConfig.acItemMasterUiConfigPk : 0;
        } else {
            // if (!this.validateDispositionForce()) {
            //     return;
            // }
            uiConfigReq.acItemMasterUiConfigPk = this.itemmasteruiconfigdomain.uiConfig.acItemMasterUiConfigPk ? this.itemmasteruiconfigdomain.uiConfig.acItemMasterUiConfigPk : 0;
            // uiConfigReq.typeCode = this.itemmasteruiconfigdomain.uiConfig.typeCode;
            uiConfigReq.uiConfigRev = this.itemmasteruiconfigdomain.uiConfig.uiConfigRev;

            // uiConfigReq.notiTempltWarnUser = this.itemmasteruiconfigdomain.uiConfig.notiTempltWarnUser;
            // uiConfigReq.notiTempltEscalation = this.itemmasteruiconfigdomain.uiConfig.notiTempltEscalation;
            // uiConfigReq.notiTempltAssigned = this.itemmasteruiconfigdomain.uiConfig.notiTempltAssigned;
            // uiConfigReq.notiTempltApproved = this.itemmasteruiconfigdomain.uiConfig.notiTempltApproved;
            // uiConfigReq.notiTempltTaskCompleted = this.itemmasteruiconfigdomain.uiConfig.notiTempltTaskCompleted;
            // uiConfigReq.notiTempltReassigned = this.itemmasteruiconfigdomain.uiConfig.notiTempltReassigned;
            // uiConfigReq.useEmailForNc = this.itemmasteruiconfigdomain.uiConfig.useEmailForNc;

            for (var prop in this.itemmasteruiconfigdomain.uiConfig) {
                //if (this.itemmasteruiconfigdomain.uiConfig[prop] != this.itemmasteruiconfigdomain.originalUiConfig[prop] ) {
                uiConfigReq[prop] = this.itemmasteruiconfigdomain.uiConfig[prop];
                // }
            }
        }

        uiConfigReq.securityGroup = this.acsecuritygroupdomain.currentSelectedRecord.securityGroup;

        // if (uiConfigReq.invokeTraceControl != 'N' && uiConfigReq.promptForTraceability != 'T') {
        //     this.warningMessage = this.getVariMessage('TRACEABILITY_PROMPT_REQUIRED_WHEN_ITEM_MASTER_TRACEABILITY_ENABLED');
        //     angular.element('#parentWarningMess').modal('show');
        //     this.preventWarningMessageClickOk = () => {
        //         this.focusIntegrationModuleField('promptForTraceability');
        //     };
        //     return;
        // }

        let params = {
            "itemMasterUiConfig": uiConfigReq,
        };
        this.dataService.updateItemMasterUiConfig(params).then(data =>{
            if (data.data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            // if (data.data.message == "NC_TYPE_EXIST") {
            //     this.warningMessage = this.vari[0].NC_TYPE_EXIST;
            //     angular.element("#parentWarningMess").modal("show");
            //     this.preventWarningMessageClickOk = null;
            // } else if (data.data.message == "NC_TYPE_HIST_EXIST") {
            //     this.warningYesNoMessage = this.vari[0].NC_TYPE_HIST_EXIST;
            //     angular.element("#warningMessYesNo").modal("show");
            //     this.typeHist = data.data.uiConfigHist;
            //     this.itemmasteruiconfigdomain.uiConfig.uiConfigRev = this.typeHist.uiConfigRev;
            //     this.clickWarningYes = this.setHistoryToData;
            //     this.clickWarningNo = this.saveData;
            // } else if (data.data.message) {
            //     this.warningMessage = data.data.message;
            //     angular.element("#parentWarningMess").modal("show");
            //     this.preventWarningMessageClickOk = null;
            } else {
                if (data.data.itemMasterUiConfig) {
                    // this.useHistory = false;
                    this.itemmasteruiconfigdomain.uiConfig = data.data.itemMasterUiConfig;
                    // this.itemmasteruiconfigdomain.uiConfig.isCommentRevised = "F";
                    // this.itemmasteruiconfigdomain.uiConfig.isAttachmentModified = "F";
                    // this.itemmasteruiconfigdomain.uiConfig.commentText = "";
                    this.itemmasteruiconfigdomain.originalUiConfig = angular.copy(this.itemmasteruiconfigdomain.uiConfig);
                    // if ( !params.newUiConfig ) {
                    //     this.itemmasteruiconfigdomain.uiConfigListGridData[this.itemmasteruiconfigdomain.currentRecordIndex] = data.data.uiConfig;
                    // } else {
                    //     this.itemmasteruiconfigdomain.uiConfigListGridData.push( data.data.uiConfig );
                    //     this.itemmasteruiconfigdomain.currentRecordIndex = this.itemmasteruiconfigdomain.uiConfigListGridData.length - 1;
                    // }
                    this.acsecuritygroupdomain.recordEdited = false;
                    this.acsecuritygroupdomain.saveDataDisable = true;
                    this.scope.$broadcast('SAVE_CONFIGURATION');
                    this.itemmasteruiconfigdomain.uiConfigEdited = false;
                }
            }
        });
    }

    // cancelData() {
    //     this.itemmasteruiconfigdomain.resetUiConfig(this.userData);
    //     this.scope.$broadcast('CANCEL_DATA');
    // }

    // createNewUiConfig() {
    //     this.itemmasteruiconfigdomain.setDefaults(this.userData);
    //     this.dataModified();
    //     this.$state.go( 'app.nctypesetup.nctypesetupactivation.general', { "focus": "uiConfigFld" }, { "reload": 'app.nctypesetup.nctypesetupactivation.general' });
    // }

    // deleteRecord() {
    //     if (this.itemmasteruiconfigdomain.uiConfig && this.itemmasteruiconfigdomain.uiConfig.acItemMasterUiConfigPk > 0) {
    //         this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
    //         angular.element( "#warningMessYesNo" ).modal( "show" );
    //         this.clickWarningYes = this.deleteUiConfig;
    //         this.clickWarningNo = null;
    //     }
    // }

    // deleteUiConfig() {
    //     // this.scope.$broadcast('DELETE_NC_TYPE');
    //     let params = {
    //         "businessUnit": this.itemmasteruiconfigdomain.uiConfig.businessUnit,
    //         "typeCode":     this.itemmasteruiconfigdomain.uiConfig.typeCode,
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
    //             if ( this.itemmasteruiconfigdomain.uiConfigListGridData && this.itemmasteruiconfigdomain.uiConfigListGridData.length > 0 ) {
    //                 let rowIndex = this.itemmasteruiconfigdomain.uiConfigListGridData.indexOf( this.itemmasteruiconfigdomain.uiConfig );
    //                 if ( rowIndex > -1 ) {
    //                     this.itemmasteruiconfigdomain.uiConfigListGridData.splice( rowIndex, 1 );
    //                 }
    //                 this.itemmasteruiconfigdomain.uiConfig = null;
    //                 this.$state.go( 'app.nctypesetup.nctypesetupnctypelist', {}, { "reload": 'app.nctypesetup.nctypesetupnctypelist' });
    //             }
    //         }
    //     });
    // }

    // prevRecord() {
    //     if (this.itemmasteruiconfigdomain.originalGridData && this.itemmasteruiconfigdomain.originalGridData.length > 1 && this.itemmasteruiconfigdomain.currentRecordIndex > 0) {
    //         this.itemmasteruiconfigdomain.currentRecordIndex--;
    //         this.setRecord(this.itemmasteruiconfigdomain.originalGridData[this.itemmasteruiconfigdomain.currentRecordIndex]);
    //     }
    // }

    // nextRecord() {
    //     if (this.itemmasteruiconfigdomain.originalGridData && this.itemmasteruiconfigdomain.originalGridData.length > 1 && this.itemmasteruiconfigdomain.currentRecordIndex < this.itemmasteruiconfigdomain.originalGridData.length - 1) {
    //         this.itemmasteruiconfigdomain.currentRecordIndex++;
    //         this.setRecord(this.itemmasteruiconfigdomain.originalGridData[this.itemmasteruiconfigdomain.currentRecordIndex]);
    //     }
    // }

    // firstRecord() {
    //     if (this.itemmasteruiconfigdomain.originalGridData && this.itemmasteruiconfigdomain.originalGridData.length > 1) {
    //         this.itemmasteruiconfigdomain.currentRecordIndex = 0;
    //         this.setRecord(this.itemmasteruiconfigdomain.originalGridData[this.itemmasteruiconfigdomain.currentRecordIndex]);
    //     }
    // }

    // lastRecord() {
    //     if (this.itemmasteruiconfigdomain.originalGridData && this.itemmasteruiconfigdomain.originalGridData.length > 1) {
    //         this.itemmasteruiconfigdomain.currentRecordIndex = this.itemmasteruiconfigdomain.originalGridData.length - 1;
    //         this.setRecord(this.itemmasteruiconfigdomain.originalGridData[this.itemmasteruiconfigdomain.currentRecordIndex]);
    //     }
    // }

    // setRecord(record) {
    //     this.itemmasteruiconfigdomain.uiConfig = record;
    //     this.itemmasteruiconfigdomain.uiConfigOriginal = angular.copy(this.itemmasteruiconfigdomain.uiConfig);
    //     this.itemmasteruiconfigdomain.originalUiConfig = angular.copy(this.itemmasteruiconfigdomain.uiConfig);
    //     this.scope.$broadcast('RECORD_CHANGED');
    // }

    // allowPrev () {
    //     return ( this.itemmasteruiconfigdomain.originalGridData && this.itemmasteruiconfigdomain.saveDataDisable && this.itemmasteruiconfigdomain.currentRecordIndex > 0 ) ? true : false;
    // }

    // allowNext () {
    //     return ( this.itemmasteruiconfigdomain.originalGridData && this.itemmasteruiconfigdomain.saveDataDisable && this.itemmasteruiconfigdomain.currentRecordIndex < ( this.itemmasteruiconfigdomain.originalGridData.length - 1 ) ) ? true : false;
    // }

    dataModified() {
        this.itemmasteruiconfigdomain.uiConfigEdited = true;
        this.acsecuritygroupdomain.recordEdited = true;
        this.acsecuritygroupdomain.saveDataDisable = false;
    }

    // getNcProcessReportTypeList() {
    //     if (this.itemmasteruiconfigdomain.uiConfig && this.itemmasteruiconfigdomain.uiConfig.typeCode) {
    //         let params = {
    //             "businessUnit": this.itemmasteruiconfigdomain.uiConfig.businessUnit
    //         };
    //         this.dataService.getNcProcessReportTypeRecordsList(params).then(data =>{
    //             if (data.data.message) {
    //                 this.warningMessage = data.data.message;
    //                 angular.element( "#parentWarningMess" ).modal( "show" );
    //                 this.preventWarningMessageClickOk = null;
    //             } else {
    //                 this.itemmasteruiconfigdomain.processReportList = data.data.processReportList ? data.data.processReportList :  [];
    //             }
    //         });
    //     }
    // }

    // setHistoryToData() {
    //     this.useHistory = true;
    //     this.saveData();
    // }

    // isUiConfigModuleViewOnly() {
    //     if (this.itemmasteruiconfigdomain.uiConfig.acItemMasterUiConfigPk != 0 && this.itemmasteruiconfigdomain.saveDataDisable == true) {
    //         if (this.itemmasteruiconfigdomain.accessType != "E" || this.itemmasteruiconfigdomain.uiConfig.businessUnit != this.userData.businessUnit) {
    //             this.itemmasteruiconfigdomain.screenIsViewOnly = true;
    //             this.itemmasteruiconfigdomain.createNewDisable = true;
    //             this.itemmasteruiconfigdomain.deleteDisable = true;
    //             this.itemmasteruiconfigdomain.saveDataDisable = true;
    //             return true;
    //         } else {
    //             this.itemmasteruiconfigdomain.createNewDisable = false;
    //             this.itemmasteruiconfigdomain.deleteDisable = false;
    //             this.itemmasteruiconfigdomain.saveDataDisable = true;
    //             this.itemmasteruiconfigdomain.screenIsViewOnly = false;
    //             return false;
    //         }
    //     } else {
    //         this.itemmasteruiconfigdomain.screenIsViewOnly = false;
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
    //     uiConfigReq.isCommentRevised = this.itemmasteruiconfigdomain.uiConfig.isCommentRevised;
    //     if (this.itemmasteruiconfigdomain.uiConfig && this.itemmasteruiconfigdomain.uiConfig.isCommentRevised == "T") {
    //         uiConfigReq.commentText = this.removeHeadAndBodyTagsFromHTML(this.itemmasteruiconfigdomain.uiConfig.commentText);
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
    //     if (this.itemmasteruiconfigdomain.uiConfig.fillDisNew == "T" || this.itemmasteruiconfigdomain.uiConfig.fillDisWpd == "T" ||
    //         this.itemmasteruiconfigdomain.uiConfig.fillDisSpr == "T" || this.itemmasteruiconfigdomain.uiConfig.fillDisWd == "T") {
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
