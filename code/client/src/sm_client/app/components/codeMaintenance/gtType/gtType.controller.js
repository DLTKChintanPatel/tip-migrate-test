// LINT_TAG CC4C6B72AB8DE4D133B3D784E6D21C441D2CF6B1E96E7A0471CB335AD6734867
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class GTTypeController extends ComponentController {
    constructor ( name, dataService, gttypedomain, gttypeservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = gttypedomain;
        this.gttypeservice = gttypeservice;
        this.dataService = dataService;
        this.dmscope = $scope;
        this.Scope = $scope.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.useHistory = null;
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain.allAttachmentBarSettings = [];

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
        this.validateGtUnAuthorizedAccess("GTfrmGtType475");

        if (!this.domain.toolFamilyList || this.domain.toolFamilyList.length == 0) {
            this.getToolFamilyList();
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

        this.getNcProcessReportTypeList();
    }

    getToolFamilyList() {
        let self = this;
        let params = {
            "businessUnit": this.userData.businessUnit,
            "status":       "A"
        };
        this.dataService.getToolFamilyList(params).then( result => {
            $log.info("getToolFamilyList result: ", result);
            let data = result.data;
            if (data.message) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.toolFamilyList = data.toolFamilyList;
            }
        });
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
        if ( !this.domain.gtType.gtTypePk) {
            if (!this.domain.gtType.gtype || this.domain.gtType.gtype.length < 2) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_GT_TYPE;
                angular.element("#parentWarningMess").modal("show");
                this.preventWarningMessageClickOk = function() {
                    setTimeout( function () {
                        $("#gtTypeFld").focus();
                    }, 300 );
                };
                return;
            }
            // else if(!this.validateDispositionForce()){
            //     return;
            // }
        }
        // else{
        // if(!this.validateDispositionForce()){
        //     return;
        // }
        // for(var prop in this.domain.gtType){
        //     if(this.domain.gtType[prop] != this.domain.originalGTType[prop] ){
        //         gtTypeReq[prop] = this.domain.gtType[prop];
        //     }
        // }
        // }

        // let params = {
        //     gtType :        gtTypeReq,
        //     newGTType:      gtTypeReq.gtTypePk? false: true,
        //     historyRecord:  (gtTypeReq.gtTypePk == 0 && gtTypeReq.typeRev > 0)? true:false,
        //     useHistory:     this.useHistory
        // }

        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            let params = this.domain.gtType;
            params.gtTypePk = this.domain.gtType.gtTypePk ? this.domain.gtType.gtTypePk : 0;

            //set comments text
            params.commentsTextEdited = this.domain.gtType.commentsTextEdited;
            if (this.domain.gtType && this.domain.gtType.commentsTextEdited) {
                params.commentsText = this.removeHeadAndBodyTagsFromHTML(this.domain.gtType.commentText);
            }
            params.certReportTextEdited = this.domain.gtType.certReportTextEdited;
            if (this.domain.gtType && this.domain.gtType.certReportTextEdited) {
                params.certReportText = this.removeHeadAndBodyTagsFromHTML(this.domain.gtType.certReportText);
            }
            params.useHistory = this.useHistory;
            params.isNew = this.domain.gtType.gtTypePk == 0 ? true : false;

            this.dataService.saveOrUpdateGTType(params).then(data =>{
                if (data.data.message == "DUPLICATE_GT_TYPE_USE_HISTORY") {
                    let warningMessage = this.vari[0].DUPLICATE_GT_TYPE_USE_HISTORY;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                        .then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.useHistory = true;
                                this.saveData();
                            } else {
                                this.useHistory = false;
                                this.saveData();
                            }
                        });
                } else if (data.data.message == "DUPLICATE_GT_TYPE") {
                    let warningMessage = this.vari[0].DUPLICATE_GT_TYPE;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.data.message) {
                    let warningMessage = data.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.data.gtType) {
                        this.useHistory = null;
                        this.domain.gtType = angular.copy(data.data.gtType);
                        this.domain.gtType.commentsTextEdited = false;
                        this.domain.gtType.certReportTextEdited = false;
                        this.domain.originalGTType = angular.copy(this.domain.gtType);
                        if ( !params.isNew ) {
                            this.domain.gttypelistGridData[this.domain.currentRecordIndex] = data.data.gtType;
                        } else {
                            this.domain.gttypelistGridData.push( data.data.gtType );
                            this.domain.currentRecordIndex = this.domain.gttypelistGridData.length - 1;
                        }
                        this.domain.currentSelectedRecord = data.data.gtType;
                        this.domain.saveDataDisable = true;
                        this.domain.createNewDisable = false;
                        this.dmscope.$broadcast('SAVE_DATA_GT_TYPE');
                    }
                }
                // this.dmscope.$broadcast('SAVE_DATA_GT_TYPE');
            });
        });
    }

    cancelData() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.resetGTType();
            this.isGTTypeModuleViewOnly();
            this.domain.localizationService.cancelChanges();
            this.dmscope.$broadcast('CANCEL_DATA');
            this.dmscope.$broadcast('CANCEL_DATA_CHILD');
        });
    }

    createNewGTType() {
        this.domain.setDefaults(this.userData);
        this.dataModified();
        this.isGTTypeModuleViewOnly();
        this.$state.go( 'app.gttype.gttypeactivation', { "focus": "gtTypeFld" }, { "reload": 'app.gttype.gttypeactivation' });
    }

    deleteRecord() {
        if (this.domain.gtType && this.domain.gtType.gtTypePk > 0) {
            this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            angular.element( "#warningMessYesNo" ).modal( "show" );
            this.clickWarningYes = this.deleteGTType;
            this.clickWarningNo = null;
        }
    }

    deleteGTType() {
        let params = {
            "businessUnit": this.domain.gtType.businessUnit,
            "gtype":        this.domain.currentSelectedRecord.gtype,
        };
        this.dataService.deleteGtType(params).then(data =>{
            if (data.data.message) {
                if (data.data.message == "CANNOT_DELETE_GT_TYPE") {
                    this.warningMessage = this.vari[0][data.data.message];
                } else {
                    this.warningMessage = data.data.message;
                }
                angular.element("#parentWarningMess").modal("show");
                this.preventWarningMessageClickOk = null;
            } else {
                if ( this.domain.gttypelistGridData && this.domain.gttypelistGridData.length > 0 ) {
                    let rowIndex = this.domain.gttypelistGridData.indexOf( this.domain.currentSelectedRecord );
                    if ( rowIndex > -1 ) {
                        this.domain.gttypelistGridData.splice( rowIndex, 1 );
                    }
                    this.domain.gtType = null;
                    this.$state.go( 'app.gttype.gttypelist', {}, { "reload": 'app.gttype.gttypelist' });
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
        this.domain.currentSelectedRecord = record;
        this.domain.setGTType(record);
        this.domain.gtTypeOriginal = angular.copy(this.domain.gtType);
        this.domain.originalGTType = angular.copy(this.domain.gtType);
        this.isGTTypeModuleViewOnly();
        this.dmscope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && !this.isLanguageEdited() && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && !this.isLanguageEdited() && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }

    dataModified() {
        this.domain.saveDataDisable = false;
    }

    getNcProcessReportTypeList() {
        if (this.domain.gtType && this.domain.gtType.typeCode) {
            let params = {
                "businessUnit": this.domain.gtType.businessUnit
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

    isGTTypeModuleViewOnly() {
        if (this.domain.gtType.gtTypePk != 0 && this.domain.saveDataDisable == true) {
            if (this.domain.accessType != "E" || this.domain.gtType.businessUnit != this.userData.businessUnit) {
                this.domain.screenIsViewOnly = true;
                if (this.domain.accessType != "E") {
                    this.domain.createNewDisable = true;
                }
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

    checkGoingIsTotallyNewState () {
        let goingToState = super.getGoingToState();
        if ( !goingToState.includes("app.gttype")) {
            return true;
        }
        return false;
    }

    validateDispositionForce() {
        if (this.domain.gtType.fillDisNew == "T" || this.domain.gtType.fillDisWpd == "T" ||
            this.domain.gtType.fillDisSpr == "T" || this.domain.gtType.fillDisWd == "T") {
            return true;
        }
        this.warningMessage = this.vari[0].DISPOSITION_CODE_REQUIRED;
        angular.element("#parentWarningMess").modal("show");
        this.preventWarningMessageClickOk = function() {
            this.$state.go( 'app.gttype.gttypecodeusage.force');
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

export default GTTypeController;