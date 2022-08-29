// LINT_TAG 9976562869D6C7B7C7058B171FB239376BE2262FE56149D560DE3656F4E9EC41
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class IpTypeParamsController extends ComponentController {
    constructor ( name, dataService, iptypeparamsdomain, iptypeparamsservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super( name, dataService, $state, $q, $scope );
        this.domain = iptypeparamsdomain;
        this.Scope = $scope.vm;
        this.ipTypeParamsScope = $scope;
        this.$state = $state;
        if (this.$state.previousState.name && !this.$state.previousState.name.includes("iptypeparams")) {
            this.resetFlags();
        }
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.ipTypeParamsService = iptypeparamsservice;
        this.vari = this.dataService.returnLanguage();
        this.domain.allAttachmentBarSettings = [];

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.messageTypeArray = [ {
            "id":   'N',
            "name": this.vari[0].NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.vari[0].NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.vari[0].NMP_PREVENT
        } ];

        this.validateOptions = [ {
            "id":   'O',
            "name": this.vari[0].O_TO_TURN_VALIDATIONS_OFF
        }, {
            "id":   'L',
            "name": this.vari[0].L_TO_TURN_LOOKUPS_ON
        }, {
            "id":   'V',
            "name": this.vari[0].V_TO_TURN_VALIDATIONS_ON
        }, {
            "id":   'N',
            "name": this.vari[0].N_TO_TURN_VALIDATIONS_ON_THAT_ALLOW_NULL_VALUES
        } ];

        let self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'PREVENT_ADDING_EMPTY_INSPECTION_TYPE', function () {
            self.saveRecord();
        } );

        this.getOperationStatusList();

        super.activate();
    }

    // Navigation
    prevRecord () {
        $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentIpTypeParamsRecordIndex > 0 ) {
                this.domain.currentIpTypeParamsRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpTypeParamsRecordIndex] );
            }
        }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentIpTypeParamsRecordIndex < this.domain.currentGridResults.length - 1 ) {
                this.domain.currentIpTypeParamsRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpTypeParamsRecordIndex] );
            }
        }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentIpTypeParamsRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpTypeParamsRecordIndex] );
            }
        }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentIpTypeParamsRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpTypeParamsRecordIndex] );
            }
        }
    }

    checkIfUnsavedDataAvailable () {
        if ( this.domain.dataChanged || this.isLanguageEdited() ) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element( "#ipTypeParamsParentWarningModal" ).modal( "show" );
            return true;
        }
        return false;
    }

    setRecord ( record ) {
        this.domain.selectedListRow = record;
        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
        this.resetFlags();
        this.ipTypeParamsScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
        this.ipTypeParamsScope.$broadcast( 'RECORD_CHANGED_CHILD' );
        // this.parentRecordChanged();
    }

    dataChanged() {
        this.domain.dataChanged = true;
        this.domain.saveDataDisable = false;
        this.domain.deleteDisable = true;
    }

    cancelEdit() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.resetFlags();
            this.domain.selectedListRow = angular.copy(this.domain.originalRecord);
            let rowIndex = this.domain.currentGridResults.findIndex(row => row.ipTypePk == this.domain.selectedListRow.ipTypePk);
            if (rowIndex > -1) {
                this.domain.currentGridResults[rowIndex] = this.domain.selectedListRow;
            }
            rowIndex = this.domain.ipTypeParamsGridData.findIndex(row => row.ipTypePk == this.domain.selectedListRow.ipTypePk);
            if (rowIndex > -1) {
                this.domain.ipTypeParamsGridData[rowIndex] = this.domain.selectedListRow;
            }
            this.domain.localizationService.cancelChanges();
            this.ipTypeParamsScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
            this.ipTypeParamsScope.$broadcast( 'RECORD_CHANGED_CHILD' );
        });
    }

    resetFlags() {
        this.domain.dataChanged = false;
        this.domain.saveDataDisable = true;
        this.domain.isReactivating  = false;
        this.domain.deleteDisable  = false;
        this.domain.currentRecordReportMemoFetched = false;
        this.domain.currentRecordCommentMemoFetched = false;
        this.useHistory = null;
    }

    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

    // createNewRevision(){
    //     if(this.domain.selectedListRow.isActive != 'T'){
    //         this.warningYesNoMessage =  this.vari[0].PREVIOUS_REVISION_WILL_REVERT_ALL_PARAMS_TO_MATCH_SETTINGS_OF_THE_HIGHLIGHTED_REVISION;
    //         angular.element( "#ipTypeParamsYesNoParentWarningModal" ).modal( "show" );
    //         this.softWarningMessageClickYes = this.enableScreens;
    //     }
    //     else{
    //         this.enableScreens();
    //     }
    // }

    deleteWarning() {
        this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element( "#ipTypeParamsYesNoParentWarningModal" ).modal( "show" );
        this.softWarningMessageClickYes = this.deleteRecord;
    }

    deleteRecord() {
        if (this.userData.businessUnitObj.ipTypeCodeDefault == this.domain.selectedListRow.typeCode) {
            this.warningMessage = this.vari[0].CANNOT_DELETE_THIS_IP_TYPE_AS_IT_IS_BEING_USED_AS_INTERFACE_IP_TYPE_FOR_BUSINESS_UNIT;
            angular.element( "#ipTypeParamsParentWarningModal" ).modal( "show" );
        } else {
            this.saveDataToDb(true);
        }
    }

    saveAllChanges() {
        let languageUpdatePromise = Promise.resolve(!this.domain.saveDataDisable);
        if (this.isLanguageEdited()) {
            languageUpdatePromise = this.domain.localizationService.saveChanges();
        }
        if (!this.domain.saveDataDisable) {
            languageUpdatePromise.then(moveForward => moveForward && this.saveRecord());
        }
    }

    saveRecord() {
        if (this.domain.selectedListRow.typeCode == null || this.domain.selectedListRow.typeCode.trim() == "") {
            this.messageDialogBoxService.show(this.getVariMessage('PLEASE_ENTER_IP_TYPE'), this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(() => {
                    $("#typeCodeFld").focus();
                });
        } else {
            this.useHistory = null;
            this.saveDataToDb(false);
            this.domain.savingRecord = true;
        }
    }

    saveDataToDb (isDeleting) {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.selectedListRow.commentsText = this.domain.selectedListRow.commentsText ? this.domain.removeHeadAndBodyTagsFromHTML( this.domain.selectedListRow.commentsText ) : null;
            this.domain.selectedListRow.reportHeaderCommentsText = this.domain.removeHeadAndBodyTagsFromHTML( this.domain.selectedListRow.reportHeaderCommentsText );
            this.domain.selectedListRow.reportFooterCommentsText = this.domain.removeHeadAndBodyTagsFromHTML( this.domain.selectedListRow.reportFooterCommentsText );
            this.domain.selectedListRow.labelSn = this.domain.selectedListRow.labelSn === '1' ? 1 : 0;
            let params = {
                "ipTypeRecord":   this.domain.selectedListRow,
                "businessUnit":   this.domain.selectedListRow.businessUnit,
                "isCreating":     ( this.domain.selectedListRow.ipTypePk != 0 && this.domain.selectedListRow.ipTypePk > 0 ) ? false : true,
                "isUpdating":     !isDeleting && this.domain.selectedListRow.ipTypePk > 0 ? true : false,
                "isDeleting":     isDeleting ? isDeleting : false,
                "isReactivating": this.domain.isReactivating ? true : false,
                "useHistory":     this.useHistory
            };
            this.dataService.saveIpdateDeleteIpType( params ).then( data =>{
                $log.info( "saveDataToDb result: ", data );
                this.domain.savingRecord = false;
                if ( data.data.message) {
                    if (data.data.message != "INACTIVE_IP_TYPE_EXISTS") {
                        this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(() => {
                                $("#typeCodeFld").focus();
                            });
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then((response) => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.useHistory = true;
                                } else {
                                    this.useHistory = false;
                                }
                                this.saveDataToDb(false);
                            });
                    }
                } else {
                    // if(data.data.message == "NO_MODIFICATION_MADE"){
                    //     this.cancelEdit()
                    // }
                    if (data.data.ipTypeRecord) {
                        if (data.data.ipTypeRecord.labelSn === 0) {
                            data.data.ipTypeRecord.labelSn = '0';
                        } else if (data.data.ipTypeRecord.labelSn === 1) {
                            data.data.ipTypeRecord.labelSn = '1';
                        }
                    }

                    if ( params.isUpdating ) {
                        this.domain.currentGridResults[this.domain.currentIpTypeParamsRecordIndex] = data.data.ipTypeRecord;

                        let rowIndex = -1;
                        for (let i = 0; i < this.domain.ipTypeParamsGridData.length; ++i) {
                            if (this.domain.ipTypeParamsGridData[i].typeCode == data.data.ipTypeRecord.typeCode) {
                                rowIndex = i;
                                break;
                            }
                        }
                        if (rowIndex > -1) {
                            this.domain.ipTypeParamsGridData[rowIndex] = data.data.ipTypeRecord;
                        }
                    } else if (params.isCreating) {
                        this.domain.ipTypeParamsGridData.push( data.data.ipTypeRecord );
                        this.domain.currentIpTypeParamsRecordIndex = this.domain.currentGridResults.length - 1;
                    } else if (params.isDeleting) {
                        // if ( this.domain.ipTypeParamsGridData && this.domain.ipTypeParamsGridData.length > 0 ) {
                        //     let rowIndex = this.domain.ipTypeParamsGridData.indexOf( this.domain.selectedListRow );
                        //     if ( rowIndex > -1 ) {
                        //         this.domain.ipTypeParamsGridData.splice( rowIndex, 1 );
                        //     }
                        // }
                        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 0 ) {
                            let rowIndex = this.domain.currentGridResults.indexOf( this.domain.selectedListRow );
                            if ( rowIndex > -1 ) {
                                this.domain.currentGridResults.splice( rowIndex, 1 );
                            }
                        }
                        if (this.domain.ipTypeParamsGridData && this.domain.ipTypeParamsGridData.length > 0) {
                            let rowIndex = this.domain.ipTypeParamsGridData.indexOf(this.domain.selectedListRow);
                            if (rowIndex > -1) {
                                this.domain.ipTypeParamsGridData.splice(rowIndex, 1);
                            }
                        }
                        this.domain.selectedListRow = null;
                        this.domain.originalRecord = null;
                        this.resetFlags();
                        this.$state.go( "app.iptypeparams.iptypeparamslist", {},  { "reload": 'app.iptypeparams.iptypeparamslist' } );
                        return;
                    }

                    this.domain.selectedListRow = data.data.ipTypeRecord;
                    this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
                    this.resetFlags();
                    this.ipTypeParamsScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
                    // this.parentRecordChanged();
                    if (params.isUpdating || params.isCreating) {
                        this.ipTypeParamsScope.$broadcast( 'SAVE_CONFIGURATION' );
                        if (this.$state.current.name.includes('iptypeparamsuiconfig')) {
                            if (this.$state.current.name.includes('iptypeparamsuiconfig.ipinspectidentuiconfigidentification')) {
                                this.$state.go('app.iptypeparams.iptypeparamsuiconfig.ipinspectidentuiconfigidentification', {}, { 'reload': 'app.iptypeparams.iptypeparamsuiconfig.ipinspectidentuiconfigidentification' } );
                            } else if (this.$state.current.name.includes('iptypeparamsuiconfig.ipinspectcreateuiuiconfigcreate')) {
                                this.$state.go('app.iptypeparams.iptypeparamsuiconfig.ipinspectcreateuiuiconfigcreate', {}, { 'reload': 'app.iptypeparams.iptypeparamsuiconfig.ipinspectcreateuiuiconfigcreate' } );
                            }
                        }
                    }
                }
            });
        });
    }

    createNewRecord() {
        // this.domain.recordCreationInProcess = true;
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.domain.selectedListRow = {};
        this.domain.selectedListRow.activateCompReplacement = "F";
        this.domain.selectedListRow.activateFaiButton = "F";
        this.domain.selectedListRow.activateFaiRslt = "F";
        this.domain.selectedListRow.activateSupersededParts = "F";
        this.domain.selectedListRow.activateTimeTrac =  "T";
        this.domain.selectedListRow.addPageFooter =  "F";
        this.domain.selectedListRow.addPageHeader = "F";
        this.domain.selectedListRow.allowCauseCode = 'T';
        this.domain.selectedListRow.allowDefectCode = "T";
        this.domain.selectedListRow.allowModPartRev = "T";
        this.domain.selectedListRow.allowNcWoMrb = "F";
        this.domain.selectedListRow.alwDtEntOnLot = "F";
        this.domain.selectedListRow.alwPfEdAftMeas = "P";
        this.domain.selectedListRow.attachmentGrp = 0;
        this.domain.selectedListRow.businessUnit = this.userData.businessUnit;
        this.domain.selectedListRow.checkForOpenNc = "M";
        this.domain.selectedListRow.checkPartRev = "F";
        this.domain.selectedListRow.commCodeValidate = "F";
        this.domain.selectedListRow.contractValidate = "F";
        this.domain.selectedListRow.createSnTransRecord = "T";
        this.domain.selectedListRow.createTraceableTransRecord = "T";
        this.domain.selectedListRow.createWorkorderTransRecord = "T";
        this.domain.selectedListRow.critInstHeaderToNc = "T";
        this.domain.selectedListRow.critInstToNc = "T";
        this.domain.selectedListRow.critRemrkHeaderToNc = "T";
        this.domain.selectedListRow.critRmrkToNc = "T";
        this.domain.selectedListRow.cricAutoSaveFreq = 1;
        this.domain.selectedListRow.country = "USA";
        this.domain.selectedListRow.defaultManProcRefToWo = "F";
        this.domain.selectedListRow.defaultReportLayout = "S";
        this.domain.selectedListRow.defPassCritFaiComplete = "F";
        this.domain.selectedListRow.dfltCritStatusOnPass = "";
        this.domain.selectedListRow.dfltCritStatusOnFail = "";
        this.domain.selectedListRow.dfltNewInspType = "L";
        this.domain.selectedListRow.dispLotNmbrLabl = "F";//
        this.domain.selectedListRow.dispIpNcBthHst = "B";
        this.domain.selectedListRow.editContract = "T";
        this.domain.selectedListRow.editExpirDate = "F";//
        this.domain.selectedListRow.editPn = "T";
        this.domain.selectedListRow.editProject = "T";
        this.domain.selectedListRow.enableConfigUpdate = "T";
        this.domain.selectedListRow.faiProcessType = "S";
        this.domain.selectedListRow.filterOpcodeFindForm = "F";
        this.domain.selectedListRow.firstArticleKeyRel = "O";
        this.domain.selectedListRow.firstReceipt = "F";
        this.domain.selectedListRow.forceFiIfFirst = "F";
        this.domain.selectedListRow.forceWoSn = "T";
        this.domain.selectedListRow.fracasIdValidate = "O";
        this.domain.selectedListRow.frcCmpltLotPop = "F";
        this.domain.selectedListRow.frcDefectCodeFailCrit = "M";
        this.domain.selectedListRow.holdOpenInMrb = "F"; //
        this.domain.selectedListRow.hostOrderNumValidate = "O";
        this.domain.selectedListRow.ipTypePk = 0;
        this.domain.selectedListRow.labelPrompt = "F";
        this.domain.selectedListRow.labelSn = "0";
        this.domain.selectedListRow.locationValidate = "O";
        this.domain.selectedListRow.lockInspectedBy = "F";
        this.domain.selectedListRow.lockManProcRef = "F";
        this.domain.selectedListRow.lockProcessCode = "F";
        this.domain.selectedListRow.lockWorkSupervisorFld = "F";
        this.domain.selectedListRow.manPartNumValidate = "O";
        this.domain.selectedListRow.manProcessRefValidate = "O";
        this.domain.selectedListRow.notifyFai = "T";
        this.domain.selectedListRow.partgroupValidate = "O";
        this.domain.selectedListRow.pcValidate = "O";
        this.domain.selectedListRow.plannerValidate = "O";
        this.domain.selectedListRow.preventCompleteWoNc = "T";
        this.domain.selectedListRow.prmptBfLblPrint = "F";
        this.domain.selectedListRow.productGroupValidate = "O";
        this.domain.selectedListRow.productSubGroupValidate = "O";
        this.domain.selectedListRow.programValidate = "O";
        this.domain.selectedListRow.projectValidate = "O";
        this.domain.selectedListRow.prvntCmpltOnNcr = "T";
        this.domain.selectedListRow.prvntInspCmplt = "T";
        this.domain.selectedListRow.requireSerialMeasurements = "T";
        this.domain.selectedListRow.reqResultText = "N";
        this.domain.selectedListRow.reqPassFail = "M";
        this.domain.selectedListRow.requireStepOrder = "F";
        this.domain.selectedListRow.requireStepOrderSub = "F";
        this.domain.selectedListRow.reqInspectRemarkAttach = "T";
        this.domain.selectedListRow.rnmbrValidate = "N";
        this.domain.selectedListRow.rstatus = "A";
        this.domain.selectedListRow.rStatus = "A";
        this.domain.selectedListRow.salesOrdLineNumValidate = "O";
        this.domain.selectedListRow.salesOrdNumValidate = "O";
        this.domain.selectedListRow.saveNumInIpSpc = "F";
        this.domain.selectedListRow.statusRequired = "T";
        this.domain.selectedListRow.specGrpOrd = 1;
        this.domain.selectedListRow.pgrpGrpOrd = 1;
        this.domain.selectedListRow.commGrpOrd = 1;
        this.domain.selectedListRow.processGrpOrd = 1;
        this.domain.selectedListRow.operationGrpOrd = 1;
        this.domain.selectedListRow.supplierPartNumValidate = "O";
        this.domain.selectedListRow.typeCode = null;
        this.domain.selectedListRow.typeLotPopup = "N";
        this.domain.selectedListRow.typeRev = 1;
        this.domain.selectedListRow.useDefectLocRel = "F";
        this.domain.selectedListRow.useDefIfnoCrit = "T";
        this.domain.selectedListRow.useProcessToDefect = "F";
        this.domain.selectedListRow.useProjectToProgram = "F";
        this.domain.selectedListRow.useSerialFromSn = "T";
        this.domain.selectedListRow.usingNcTrace = "T";
        this.domain.selectedListRow.warnIpCantComplete = "T";
        this.domain.selectedListRow.wdsBarCode = "F";
        this.domain.selectedListRow.workSupervisorValidate = "O";
        this.domain.selectedListRow.prevFailCritFaiComplete = "F";
        this.domain.selectedListRow.noCritCmnt1 = "No Inspection Criteria Exists for this Inspection";
        this.domain.selectedListRow.noCritCmnt2 = "Please contact your Supervisor";
        this.domain.selectedListRow.statusRequried = "T";
        this.domain.selectedListRow.critRmrkHeaderToNc = "T";
        this.domain.selectedListRow.gageValidate = "O";
        $( "#ipTypeComments" ).html( "" );
        $( "#reportHeaderComments" ).html( "" );
        $( "#reportFooterComments" ).html( "" );
        this.dataChanged();
        this.$state.go( "app.iptypeparams.iptypeparamsactivation", {},  { "reload": 'app.iptypeparams.iptypeparamsactivation' } );
    }

    getHistoryList() {
        let params = {
            "businessUnit": this.domain.selectedListRow.businessUnit,
            "typeCode":     this.domain.selectedListRow.typeCode
        };
        this.dataService.getIpTypeHistoryList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element( '#ipTypeParamsParentWarningModal' ).modal( 'show' );
            } else {
                this.domain.showIpTypeHistory = true;
                this.domain.ipTypeParamsGridData = data.data.types ? data.data.types : [];
                this.domain.selectedListRow = null;
                this.$state.go( "app.iptypeparams.iptypeparamslist", {},  { "reload": 'app.iptypeparams.iptypeparamslist' } );
            }
        });
    }

    getIpTypeList() {
        this.domain.showIpTypeHistory = false;
        this.domain.selectedListRow = null;
        this.domain.originalRecord = null;
        this.domain.ipTypeParamsGridData = [];
        this.$state.go( "app.iptypeparams.iptypeparamslist", {},  { "reload": 'app.iptypeparams.iptypeparamslist' } );
    }

    getOperationStatusList() {
        if (!this.domain.criteriaStatusList || this.domain.criteriaStatusList.length == 0) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getOperationStatusList(params).then(data =>{
                if (data.data.message) {
                    data.data.message = data.data.message;
                    angular.element("#ipTypeParamsParentWarningModal").modal('show');
                } else {
                    this.domain.criteriaStatusList = data.data.statusCodeList ?  data.data.statusCodeList : [];
                    this.domain.criteriaStatusList.sort();
                }
            });
        }
    }

    cleanupHandlerEvent ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( (this.domain.dataChanged || this.isLanguageEdited()) && (!super.getGoingToState().startsWith('app.iptypeparams.iptypeparamsuiconfig') && !super.getGoingToState().includes("iptypeparams"))) {
                    event.preventDefault();
                    /*this.parentScope.ipTypeParamsScope.vm.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#ipTypeParamsParentWarningModal' ).modal( 'show' );*/
                    if (!this.domain.saveDataWarningModalActive) {
                        this.domain.saveDataWarningModalActive = true;
                        this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(() => this.domain.saveDataWarningModalActive = false);
                    }
                } else {
                    if (!this.hasSavedAttachmentBars) {
                        event.preventDefault();
                        let goingToState = super.getGoingToState();
                        let goingToStateParams = super.getGoingToStateParams();
                        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                            this.hasSavedAttachmentBars = true;
                            this.$state.go(goingToState, goingToStateParams);
                        });
                    } else {
                        this.hasSavedAttachmentBars = false;
                    }
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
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

    showWarningMessage(msg) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    allowPrev() {
        return this.domain.currentGridResults && this.domain.currentGridResults.length && this.domain.currentIpTypeParamsRecordIndex > 0;
    }

    allowNext() {
        return this.domain.currentGridResults && this.domain.currentGridResults.length && this.domain.currentIpTypeParamsRecordIndex < this.domain.currentGridResults.length - 1;
    }
}

export default IpTypeParamsController;
