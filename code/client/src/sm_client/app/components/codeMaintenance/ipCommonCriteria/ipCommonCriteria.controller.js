// LINT_TAG 37D170D46C994C533B7A2491B0A8FD2C14904B39B73E46206B43CB8D30EBA752
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class IpCommonCriteriaController extends ComponentController {
    constructor ( name, dataService, ipcommoncriteriadomain, ipCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super( name, dataService, $state, $q, $scope );
        this.domain = ipcommoncriteriadomain;
        this.ipCommonCriteriaService = ipCommonCriteriaService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.critCodeScope = $scope;
        this.$state = $state;
        this.timeout = $timeout;
        this.domain.requiredToolsList = [];
        this.domain.requiredToolChanged = false;
        this.domain.allAttachmentBarSettings = [];
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService =  messageDialogBoxService;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.getIpSetup();
        if ($stateParams && $stateParams.module != this.domain.fromModule) {
            this.domain.fromModule = $stateParams.module;
        }

        this.domain.fromModule == "IP" ? this.validateUnAuthorizedAccess("IPfrmIpCommCrit121") : this.validateUnAuthorizedAccess('SFEfrmIpCommCrit827');
    }

    getIpSetup () {
        if (  !this.domain.ipSetup ||  !this.domain.ipSetup.ipsetupSn ) {
            this.ipCommonCriteriaService.getIpSetup( {} ).then( data => {
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#ipCommonCriteriaParentWarningModal" ).modal( "show" );
                } else {
                    this.domain.ipSetup = data.ipSetup;
                }
            } );
        }
    }
    //determineAccess() {
    //    this.domain.editAccess = this.userData.menuAccessMap.IPfrmIpInspect4 === 'E';
    //    this.domain.viewAccess = this.userData.menuAccessMap.IPfrmIpInspect4 === 'V' || this.userData.menuAccessMap.IPfrmIpInspect4 === 'E';
    //}

    isReviewApprovalEnabled () {
        return this.domain.ipSetup && this.domain.ipSetup.reqCritApproval === 'T';
    }

    setRecord ( record, scope ) {
        this.domain.modifiedCritRecord = null;
        this.domain.selectedListRow = record;
        this.domain.recordCreationInProcess = false;
        this.domain.deleteDisable = this.domain.accessType != "E" || record.businessUnit != this.userData.businessUnit;
        this.domain.createNewDisable = this.domain.accessType != "E";

        this.updateButtons();
        this.updateHeaderInfo( record );
        this.updateTextRevision();
        this.checkCustomTolerance();
        this.critCodeScope.$broadcast( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    updateTextRevision () {
        if ( this.domain.selectedListRow ) {
            this.domain.selectedListRow.isReviewTextRevised = 'F';
            this.domain.selectedListRow.isInstTextRevised = 'F';
        }
    }

    dataChangedParentClass () {
        this.domain.saveDataDisable = false;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.updateButtons();
    }

    removeHeadAndBodyTagsFromHTML ( memoText ) {
        let htmlText = memoText;
        $log.info( 'Original text :' + htmlText );
        let wrapped = $( "<div>" + htmlText + "</div>" );
        wrapped.find( "meta" ).remove();
        wrapped.find( "title" ).remove();
        memoText = wrapped.html();
        $log.info( 'Modified text with Head and Body removed :' + memoText );
        return memoText;
    }

    updateHeaderInfo ( critRecord ) {
        this.domain.headerData.critCode = critRecord ? critRecord.critCode : "";
        this.domain.headerData.critStatus = critRecord ? critRecord.critStatus : "";
        this.domain.headerData.businessUnit = critRecord ? critRecord.businessUnit : "";
    }

    isSaveDisabled () {
        return this.domain.saveDataDisable || this.domain.requiredToolChanged;
    }

    checkIfUnsavedDataAvailable () {
        this.critCodeScope.$broadcast( 'UPDATE_DOMAIN_OBJ' );
        if ( this.domain.modifiedCritRecord && Object.keys( this.domain.modifiedCritRecord ).length > 0 ) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element( "#ipCommonCriteriaParentWarningModal" ).modal( "show" );
            return true;
        }
        return false;
    }

    // Navigation
    prevRecord () {
        $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentCritRecordIndex > 0 ) {
                this.domain.currentCritRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentCritRecordIndex], this.Scope );
            }
        }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentCritRecordIndex < this.domain.currentGridResults.length - 1 ) {
                this.domain.currentCritRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentCritRecordIndex], this.Scope );
            }
        }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentCritRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentCritRecordIndex], this.Scope );
            }
        }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentCritRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord( this.domain.currentGridResults[this.domain.currentCritRecordIndex], this.Scope );
            }
        }
    }

    createNewCrit () {
        this.domain.doCreateNew = true;
        this.displayToleranceWarning = false;
        this.critCodeScope.$broadcast( 'CREATE_NEW_CRIT' );
        this.$state.go('app.ipcommoncriteria.ipcommoncriteriadetail');
    }

    deleteRecord () {
        if ( !this.domain.deleteDisable && !this.domain.recordCreationInProcess && this.domain.selectedListRow ) {
            this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            this.processingSpecificOrCommonCriteriaDelete(this, 'IP', this.domain.ipSetup.reqCritApproval, this.domain.ipSetup.approvalGroup,
                this.softWarningMessageClickYes, this.softWarningMessageClickNo);
        }
    }

    deleteDataFromDb (self = this) {
        if ( !self.domain.deleteDisable && !self.domain.recordCreationInProcess && self.domain.selectedListRow ) {
            let params = {
                "critCode":     self.domain.selectedListRow.critCode,
                "businessUnit": self.domain.selectedListRow.businessUnit
            };
            self.ipCommonCriteriaService.deleteIpCommonCriteria( params ).then( data => {
                if ( data.message ) {
                    self.warningMessage = self.vari[0][data.message] || data.message;
                    self.focusId = null;
                    angular.element( '#ipCommonCriteriaParentWarningModal' ).modal( 'show' );
                } else {
                    if ( self.domain.criteriaGridData && self.domain.criteriaGridData.length > 0 ) {
                        let rowIndex = self.domain.criteriaGridData.indexOf( self.domain.selectedListRow );
                        if ( rowIndex > -1 ) {
                            self.domain.criteriaGridData.splice( rowIndex, 1 );
                        }
                    }
                    if ( self.domain.currentGridResults && self.domain.currentGridResults.length > 0 ) {
                        let rowIndex = self.domain.currentGridResults.indexOf( self.domain.selectedListRow );
                        if ( rowIndex > -1 ) {
                            self.domain.currentGridResults.splice( rowIndex, 1 );
                        }
                    }
                    self.domain.selectedListRow = null;
                    self.domain.modifiedCritRecord = null;
                    self.updateHeaderInfo();
                    console.log( "GOING TO LIST!" );
                    self.$state.go( 'app.ipcommoncriteria.ipcommoncriterialist' );
                }
            } );
        }
    }

    cancelRecordChanges () {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.modifiedCritRecord = null;
            this.domain.saveDataDisable = true;
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = false;
            this.domain.recordCreationInProcess = false;
            this.updateButtons();
            this.updateTextRevision();
            this.critCodeScope.$broadcast( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
        });
    }

    // newRecord () {
    //     return {
    //         "critStatus":      "",
    //         "measurementType": this.domain.ipSetup && this.domain.ipSetup.sampMthdDflt ? this.domain.ipSetup.sampMthdDflt : null,
    //         "aql":             this.domain.ipSetup && this.domain.ipSetup.aqlDflt ? this.domain.ipSetup.aqlDflt : null,
    //         "inspectionLevel": this.domain.ipSetup && this.domain.ipSetup.inspLevelDflt ? this.domain.ipSetup.inspLevelDflt : null,
    //         "units2":          this.domain.ipSetup && this.domain.ipSetup.defUnits ? this.domain.ipSetup.defUnits : null,
    //         "classification":  this.domain.ipSetup && this.domain.ipSetup.dfltClassification ? this.domain.ipSetup.dfltClassification : null,
    //         "firstarticle":    this.domain.ipSetup && this.domain.ipSetup.dfltFirstarticle === 'T' ? 'T' : 'F',
    //         "lotByLot":        this.domain.ipSetup && this.domain.ipSetup.dfltLotByLot === 'T' ? 'T' : 'F',
    //         "rework":          this.domain.ipSetup && this.domain.ipSetup.dfltRework === 'T' ? 'T' : 'F',
    //         "engineering":     this.domain.ipSetup && this.domain.ipSetup.dfltEngineering === 'T' ? 'T' : 'F'
    //     };
    // }

    copyCommonCriterion ( commonCriterion ) {
        let newCommonCriterion = {};
        for ( let key in commonCriterion ) {
            newCommonCriterion[key] = commonCriterion[key];
        }
        return newCommonCriterion;
    }

    clickWarningOk () {
        if ( this.focusId ) {
            $( `#${this.focusId}` ).focus();
            this.focusId = null;
        }
    }

    clickWarningYes () {
        if ( this.yesAction ) {
            let yesAction = this.yesAction;
            this.yesAction = null;
            yesAction();
        }
    }

    clickWarningNo () {
        this.yesAction = null;
    }

    saveRecord () {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.critCodeScope.$broadcast( 'UPDATE_DOMAIN_OBJ' );
            if ( this.domain.modifiedCritRecord ) {
                this.domain.modifiedCritRecord.instText = this.removeHeadAndBodyTagsFromHTML( this.domain.modifiedCritRecord.instText );
                this.domain.modifiedCritRecord.reviewText = this.removeHeadAndBodyTagsFromHTML( this.domain.modifiedCritRecord.reviewText );
                if ( this.domain.recordCreationInProcess ) {
                    this.mergeHeaderInfoToDataToBeSaved( this.domain.headerData, this.domain.modifiedCritRecord );
                    if ( !this.domain.modifiedCritRecord.critCode || this.domain.modifiedCritRecord.critCode.trim() == '' ) {
                        this.warningMessage = this.vari[0].ENTER_CRIT_CODE_BEFORE_CONTINUING;
                        angular.element( "#ipCommonCriteriaParentWarningModal" ).modal( "show" );
                        return;
                    }
                    // else if ( this.checkIfHeaderValuesEmpty() ) {
                    //     this.warningYesNoMessage = this.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION;
                    //     angular.element( "#ipCommonCriteriaYesNoParentWarningModal" ).modal( "show" );
                    //     return;
                    // }
                }
                if (this.checkIfNoApplies()) {
                    this.warningMessage = this.vari[0].SPECIFY_APPLIES_TO_INSPECTION_TYPE;
                    angular.element("#ipCommonCriteriaParentWarningModal").modal("show");
                    return;
                }
                if (this.checkIfNoMethodSpecified()) {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_A_VALID_SAMPLE_METHOD_BEFORE_CONTINUING;
                    angular.element("#ipCommonCriteriaParentWarningModal").modal("show");
                    return;
                }
                if (this.checkIfNoQuantityOrPercentageSpecified()) {
                    if (this.domain.modifiedCritRecord.planCode == 'F') {
                        this.warningMessage = this.vari[0].SPECIFY_A_VALID_SAMPLING_QUANTITY;
                    } else {
                        this.warningMessage = this.vari[0].SPECIFY_A_VALID_SAMPLING_PERCENTAGE;
                    }
                    angular.element("#ipCommonCriteriaParentWarningModal").modal("show");
                    return;
                }
                if (this.domain.modifiedCritRecord.preloadQtyType == 'S' && (!this.domain.modifiedCritRecord.numberRowsPerPiece || this.domain.modifiedCritRecord.numberRowsPerPiece < 1)) {
                    this.warningMessage = this.getVariMessage('PLEASE_SPECIFY_THE_NUMBER_OF_ROWS_PER_PIECE');
                    angular.element("#ipCommonCriteriaParentWarningModal").modal("show");
                    return;
                }
                this.domain.userAcceptedWarnings = [];
                this.checkCustomTolerance(true);
            }
        });
    }

    checkCustomTolerance(saveToDb) {
        let record = {};
        if (saveToDb == true || (this.domain.modifiedCritRecord && this.domain.modifiedCritRecord.toleranceType)) {
            record = this.domain.modifiedCritRecord;
        } else {
            record = this.domain.selectedListRow;
        }
        if (!record) {
            return;
        }
        if (record.toleranceType == "C") {
            if (!this.domain.customDataEdited) {
                let params = {
                    "moduleFk":   record.ipCommCritPk,
                    "moduleRev":  record.critRev,
                    "moduleName": "IPC",
                };
                if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
                    return this.dataService.getAllCustomElements(params).then(data => {
                        let message = data.data.message;
                        if (message) {
                            this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            if (!data.data.elements || data.data.elements.length == 0) {
                                this.customToleranceWarning(saveToDb, false, record);
                            } else {
                                this.customToleranceWarning(saveToDb, true, record);
                            }
                        }
                    });
                } else {
                    this.customToleranceWarning(saveToDb, false, record);
                }
            } else {
                this.customToleranceWarning(saveToDb, true, record);
            }
        } else {
            this.customToleranceWarning(saveToDb, true, record);
        }
    }

    customToleranceWarning(saveToDb, hasElement, record) {
        if (hasElement) {
            if (saveToDb) {
                this.saveDataToDb();
            }
            this.displayToleranceWarning = false;
        } else {
            this.displayToleranceWarning = true;
            if (saveToDb && record.isApprovedByModified && record.isApprovedByModified == 'T') {
                let warningMessage = this.vari[0].NO_REQUIRED_DATA_COLLECTION_EXISTS_FOR_THIS_CRITERIA_APPROVAL;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (saveToDb) {
                let warningMessage = this.vari[0].NO_REQUIRED_DATA_COLLECTION_EXISTS_FOR_THIS_CRITERIA;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.saveDataToDb();
                        }
                    });
            }
        }
    }

    checkIfNoApplies () {
        return (this.domain.modifiedCritRecord.firstarticle != 'T' && this.domain.modifiedCritRecord.lotByLot != 'T' && this.domain.modifiedCritRecord.rework != 'T' && this.domain.modifiedCritRecord.engineering != 'T');
    }

    checkIfNoMethodSpecified () {
        return !this.domain.modifiedCritRecord.planCode ? true : false;
    }

    checkIfNoQuantityOrPercentageSpecified () {
        return (this.domain.modifiedCritRecord.planCode == 'F' || this.domain.modifiedCritRecord.planCode == '%') && (!this.domain.modifiedCritRecord.percentQty || this.domain.modifiedCritRecord.percentQty < 1 || Math.ceil(this.domain.modifiedCritRecord.percentQty) != this.domain.modifiedCritRecord.percentQty);
    }

    mergeHeaderInfoToDataToBeSaved ( objToBeMerged, objToBeMergedWith ) {
        $log.info( "mergeHeaderInfoToDataToBeSaved" );
        Object.keys( objToBeMerged ).forEach( function ( key ) {
            if (key != "critCode") {
                objToBeMergedWith[key] = objToBeMerged[key];
            }
        } );
        return objToBeMergedWith;
    }

    getRequiredToolsGridList(record) {
        let params = {
            "critSn":       0,
            "critCode":     record.critCode,
            "critRev":      record.critRev,
            "businessUnit": record.businessUnit
        };
        this.ipCommonCriteriaService.getRequiredToolsGridList(params).then(res => {
            if (res.message) {
                this.showWarningMessage(res.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.requiredToolsList = res.ipCritRequiredToolsList ? res.ipCritRequiredToolsList : [];
            }
        });
    }

    saveDataToDb () {
        $log.info( "saveDataToDb" );
        let params = {
            "critRecord":           this.domain.modifiedCritRecord,
            "businessUnit":         this.userData.businessUnit,
            "isCreating":           ( this.domain.modifiedCritRecord.ipCommCritPk != 0 && this.domain.modifiedCritRecord.ipCommCritPk > 0 ) ? false : true,
            "isUpdating":           this.domain.modifiedCritRecord.ipCommCritPk > 0 ? true : false,
            "userAcceptedWarnings": this.domain.userAcceptedWarnings,
            "requiredToolsList":    this.domain.requiredToolsList,
            "customElement":        this.domain.customDataEdited ? this.domain.segmentRecord : null
        };
        return this.ipCommonCriteriaService.saveIpCommonCriteria( params ).then( data =>{
            $log.info( "saveDataToDb result: ", data );
            let isSuccess = false;
            if ( data.message ) {
                if ( data.message == "DUPLICATE_CRITERIA_RECORD" ) {
                    this.warningMessage = this.vari[0][data.message];
                    angular.element( "#ipCommonCriteriaParentWarningModal" ).modal( "show" );
                } else if ( data.message == "IP_CRIT_NOT_FOUND" ) {
                    this.warningMessage = this.vari[0][data.message];
                    angular.element( "#ipCommonCriteriaParentWarningModal" ).modal( "show" );
                } else {
                    this.saveFunc = this.saveDataToDb;
                    this.handleValidationErrors( data.message );
                }
            } else {
                // this.domain.modifiedCritRecord = null;
                isSuccess = true;
                if ( params.isUpdating ) {
                    let index = this.domain.criteriaGridData.indexOf( this.domain.selectedListRow );
                    if ( index != -1 ) {
                        this.domain.criteriaGridData[index] = data.critRecord;
                    }
                    this.domain.currentGridResults[this.domain.currentCritRecordIndex] = data.critRecord;
                } else {
                    // this.domain.criteriaGridData.push( data.critRecord );
                    this.domain.currentGridResults.push( data.critRecord );
                    this.domain.currentCritRecordIndex = this.domain.currentGridResults.length - 1;
                }
                this.setRecord( data.critRecord, this.Scope );
            }
            return isSuccess;
        } );
    }

    preventWarningMessageClickOk () {
        switch ( this.warningMessage ) {
            case this.vari[0].ENTER_CRIT_CODE_BEFORE_CONTINUING:
                this.timeout(() => $( '#critCode' ).focus(), 10 );
                break;
            case this.getVariMessage('PLEASE_SPECIFY_THE_NUMBER_OF_ROWS_PER_PIECE'):
                this.timeout(() => $('#numberRowsPerPiece').focus(), 10);
                break;
            default:
                break;
        }
    }
    /*eslint-disable*/
    softWarningMessageClickYes (self = this) {
        switch ( self.warningYesNoMessage ) {
            case self.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION:
                self.saveDataToDb();
                break;
            case self.vari[0].DELETE_RECORD_CONFIRM:
                self.deleteDataFromDb(self);
                break;
            default:
                let scope = self;
                let index = self.domain.savedDataWarningMsgs.findIndex( function ( element ) {
                    return element[0] == scope.domain.focusId;
                } );
                if ( index > -1 ) {
                    self.domain.savedDataWarningMsgs.splice( index, 1 );
                    self.domain.userAcceptedWarnings.push( self.domain.focusId );
                }
                self.showNextWarningMessage();
                break;
        }
    }
    /*eslint-enable*/

    softWarningMessageClickNo (self = this) {
        switch ( self.warningMessage ) {
            case self.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION:
                break;
            default:
                self.doFocus();
                break;
        }
    }

    checkIfHeaderValuesEmpty () {
        if ( !this.domain.headerData || ( this.isEmptyOrNull( this.domain.headerData.critCode ) ) ) {
            return true;
        }
        return false;
    }

    handleValidationErrors ( message ) {
        let errors;
        let isJson = true;
        var self = this;
        try {
            errors = JSON.parse( message );
        } catch ( e ) {
            isJson = false;
        }
        if ( message.indexOf( "exception" ) >= 0 || !isJson ) {
            this.warningMessage = this.getVariMessage( message );
            angular.element( '#ipCommonCriteriaParentWarningModal' ).modal( 'show' );
        } else {
            this.warningMessage = '' ;
            this.domain.focusId = "";
            this.validData = true;
            this.domain.savedDataWarningMsgs = [];
            this.domain.userAcceptedWarnings = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";

            Object.keys( errors ).forEach( key => {
                let valType = errors[key][0];
                if ( valType == 'V' || valType == 'N' ) {
                    self.validData = false;
                    //
                    ekey = errors[key][1];
                    str = self.vari[0][ekey];
                    dkey = self.lookupObj[key];
                    errorMsg += ( str.replace( "%1%", self.vari[0][dkey] ) + '\n' );
                    if ( self.domain.focusId == "" ) {
                        self.domain.focusId = key;
                    }
                } else {
                    ekey = errors[key][1];
                    let pair = [ key, ekey ];
                    self.domain.savedDataWarningMsgs.push( pair );
                }
            } );

            if ( !this.validData ) {
                // If there are Errors, user cannot continue.
                this.domain.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                angular.element( '#ipCommonCriteriaParentWarningModal' ).modal( 'show' );
            } else {
                // If there are Warnings, user must accept them to continue
                if ( this.domain.savedDataWarningMsgs != [] ) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    showNextWarningMessage () {
        if ( this.domain.savedDataWarningMsgs.length ) {
            let key = this.domain.savedDataWarningMsgs[0][0];
            let ekey = this.domain.savedDataWarningMsgs[0][1];
            let dkey = this.lookupObj[key];

            this.domain.focusId = key;
            let createWarningMessage = this.vari[0][ekey];
            this.warningYesNoMessage = createWarningMessage.replace( "%1%", this.vari[0][dkey] );
            angular.element( '#ipCommonCriteriaYesNoParentWarningModal' ).modal( 'show' );
            return false;
        } else {
            $log.info( "showNextWarn-save: ", this.domain.ipDto );
            this.saveFunc();
            return true;
        }
    }

    doFocus () {
        if ( this.domain.focusId ) { //set focus for validation.
            $( '#' + this.domain.focusId ).focus();
            this.domain.focusId = "";
        }
    }

    /*eslint-disable*/
    checkIfHeaderValuesEmpty () {
        $log.info( "checkIfHeaderValuesEmpty" );
        if ( !this.domain.headerData || this.isEmptyOrNull( this.domain.headerData.critCode ) ) {
            return true;
        }
        return false;
    }
    /*eslint-enable*/

    isEmptyOrNull ( fieldValue ) {
        if ( !fieldValue || fieldValue.trim() == "" ) {
            return true;
        }
    }

    updateButtons () {
        $( '#createNewCritButton' ).prop( 'disabled', this.domain.createNewDisable );
        $( '#deleteRecordButton' ).prop( 'disabled', this.domain.deleteDisable );
        $( '#saveRecordButton' ).prop( 'disabled', this.domain.saveDataDisable );
        $( '#cancelRecordChangesButton' ).prop( 'disabled', this.domain.saveDataDisable );
    }

    checkGoingToStateToSaveModifiedData () {
        let goingToState = super.getGoingToState();
        if ( goingToState == "app.ipcommoncriteria.ipcommoncriteriadetail"
            || goingToState == "app.ipcommoncriteria.ipcommoncriteriareview" ) {
            return false;
        }
        return true;
    }
}

export default IpCommonCriteriaController;
