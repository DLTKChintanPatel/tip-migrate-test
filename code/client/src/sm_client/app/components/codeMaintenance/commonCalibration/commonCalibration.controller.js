// LINT_TAG 750996BE7B47BECED9411AEBC24595AD31E2F1258A236989043B4783C9C7CB29
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class CommonCalibrationController extends ComponentController {
    constructor ( name, dataService, commoncalibrationdomain, commonCalibrationService, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super( name, dataService, $state, $q, $scope );
        this.domain = commoncalibrationdomain;
        this.commonCalibrationService = commonCalibrationService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.critCodeScope = $scope;
        this.$state = $state;
        this.vari = this.dataService.returnLanguage();
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }

        this.domain.requiredToolsList = [];
        this.domain.requiredToolChanged = false;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.getIpSetup();
    }

    isSaveDisabled () {
        return this.domain.saveDataDisable || this.domain.requiredToolChanged;
    }

    getRequiredToolsGridList(record) {
        let params = {
            "critSn":       record.critSn,
            "critCode":     record.critCode,
            "critRev":      record.critRev,
            "businessUnit": record.businessUnit
        };
        this.commonCalibrationService.getRequiredToolsGridList(params).then(res => {
            if (res.message) {
                this.showWarningMessage(res.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.requiredToolsList = res.gtCritRequiredTools ? res.gtCritRequiredTools : [];
            }
        });
    }

    showWarningMessage(msg, decision) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    getIpSetup () {
        if (  !this.domain.ipSetup ||  !this.domain.ipSetup.ipsetupSn ) {
            this.dataService.getIpSetup( {} ).then( data => {
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( "#commonCalibrationParentWarningModal" ).modal( "show" );
                } else {
                    this.domain.ipSetup = data.data.ipSetup;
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
        this.domain.deleteDisable = false;
        this.domain.createNewDisable = false;
        //this.domain.createNewDisable = false;
        this.updateButtons();
        this.updateHeaderInfo( record );
        this.updateTextRevision();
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

    checkIfUnsavedDataAvailable () {
        this.critCodeScope.$broadcast( 'UPDATE_DOMAIN_OBJ' );
        if ( this.domain.modifiedCritRecord && Object.keys( this.domain.modifiedCritRecord ).length > 0 ) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element( "#commonCalibrationParentWarningModal" ).modal( "show" );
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
        $( '#createNewCritButton' ).prop( 'disabled', true );
        $( '#deleteRecordButton' ).prop( 'disabled', true );
        $( '#saveRecordButton' ).prop( 'disabled', this.domain.saveDataDisable );
        $( '#cancelRecordChangesButton' ).prop( 'disabled', this.domain.saveDataDisable );
        this.critCodeScope.$broadcast( 'CREATE_NEW_CRIT' );
        this.$state.go('app.commoncalibration.commoncalibrationdetail');
    }

    deleteRecord () {
        if ( !this.domain.deleteDisable && !this.domain.recordCreationInProcess && this.domain.selectedListRow ) {
            this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            angular.element( '#commonCalibrationYesNoParentWarningModal' ).modal( 'show' );
        }
    }

    deleteDataFromDb () {
        if ( !this.domain.deleteDisable && !this.domain.recordCreationInProcess && this.domain.selectedListRow ) {
            let params = {
                "critCode":     this.domain.selectedListRow.critCode,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };
            this.commonCalibrationService.deleteCommonCalibration( params ).then( data => {
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] || data.message;
                    this.focusId = null;
                    angular.element( '#commonCalibrationParentWarningModal' ).modal( 'show' );
                } else {
                    if ( this.domain.criteriaGridData && this.domain.criteriaGridData.length > 0 ) {
                        let rowIndex = this.domain.criteriaGridData.indexOf( this.domain.selectedListRow );
                        if ( rowIndex > -1 ) {
                            this.domain.criteriaGridData.splice( rowIndex, 1 );
                        }
                    }
                    if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 0 ) {
                        let rowIndex = this.domain.currentGridResults.indexOf( this.domain.selectedListRow );
                        if ( rowIndex > -1 ) {
                            this.domain.currentGridResults.splice( rowIndex, 1 );
                        }
                    }
                    this.domain.selectedListRow = null;
                    this.domain.modifiedCritRecord = null;
                    this.updateHeaderInfo();
                    console.log( "GOING TO LIST!" );
                    this.$state.go( 'app.commoncalibration.commoncalibrationlist' );
                }
            } );
        }
    }

    cancelRecordChanges () {
        this.domain.modifiedCritRecord = null;
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
        this.domain.recordCreationInProcess = false;
        this.updateButtons();
        this.updateTextRevision();
        this.critCodeScope.$broadcast( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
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
        this.critCodeScope.$broadcast( 'UPDATE_DOMAIN_OBJ' );
        if ( this.domain.modifiedCritRecord ) {
            // this.domain.modifiedCritRecord.instText = this.removeHeadAndBodyTagsFromHTML( this.domain.modifiedCritRecord.instText );
            // this.domain.modifiedCritRecord.reviewText = this.removeHeadAndBodyTagsFromHTML( this.domain.modifiedCritRecord.reviewText );
            // if ( this.domain.recordCreationInProcess ) {
            //     this.mergeHeaderInfoToDataToBeSaved( this.domain.headerData, this.domain.modifiedCritRecord );
            //     if ( !this.domain.modifiedCritRecord.critCode || this.domain.modifiedCritRecord.critCode.trim() == '' ) {
            //         this.warningMessage = this.vari[0].ENTER_CRIT_CODE_BEFORE_CONTINUING;
            //         angular.element( "#commonCalibrationParentWarningModal" ).modal( "show" );
            //         return;
            //     }
            //     // else if ( this.checkIfHeaderValuesEmpty() ) {
            //     //     this.warningYesNoMessage = this.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION;
            //     //     angular.element( "#commonCalibrationYesNoParentWarningModal" ).modal( "show" );
            //     //     return;
            //     // }
            // }
            this.domain.userAcceptedWarnings = [];
            this.saveDataToDb();
        }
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

    saveDataToDb (useHist) {
        $log.info( "saveDataToDb" );
        // let params = {
        //     "critRecord":           this.domain.modifiedCritRecord,
        //     "businessUnit":         this.userData.businessUnit,
        //     "isCreating":           ( this.domain.modifiedCritRecord.ipCommCritPk != 0 && this.domain.modifiedCritRecord.ipCommCritPk > 0 ) ? false : true,
        //     "isUpdating":           this.domain.modifiedCritRecord.ipCommCritPk > 0 ? true : false,
        //     "userAcceptedWarnings": this.domain.userAcceptedWarnings
        // };
        let params = angular.copy(this.domain.modifiedCritRecord);
        if (params.critSn === 0) {
            params.isNew = true;
        } else {
            params.isNew = false;
        }
        if (useHist) {
            params.useHist = useHist;
        }
        params.requiredToolsList = this.domain.requiredToolsList;
        this.commonCalibrationService.saveOrUpdateCommonCalibration( params ).then( data =>{
            $log.info( "saveOrUpdateCommonCalibration: ", data );
            if ( data.message ) {
                if ( data.message == "DUPLICATE_COMM_CRIT_CODE" ) {
                    this.warningMessage = this.vari[0][data.message];
                    angular.element( "#commonCalibrationParentWarningModal" ).modal( "show" );
                } else if ( data.message == "IP_CRIT_NOT_FOUND" ) {
                    this.warningMessage = this.vari[0][data.message];
                    angular.element( "#commonCalibrationParentWarningModal" ).modal( "show" );
                } else if ( data.message == "USE_COMM_HISTORY") {
                    this.warningYesNoMessage = this.vari[0].USE_COMM_HISTORY;
                    angular.element( '#commonCalibrationYesNoParentWarningModal' ).modal( 'show' );
                } else {
                    this.saveFunc = this.saveDataToDb;
                    this.handleValidationErrors( data.message );
                }
            } else {
                // this.domain.modifiedCritRecord = null;
                if ( !params.isNew ) {
                    let index = this.domain.criteriaGridData.indexOf( this.domain.selectedListRow );
                    if ( index != -1 ) {
                        this.domain.criteriaGridData[index] = data.commCrit;
                    }
                    this.domain.currentGridResults[this.domain.currentCritRecordIndex] = data.commCrit;
                } else {
                    // this.domain.criteriaGridData.push( data.commCrit );
                    this.domain.currentGridResults.push( params );
                    this.domain.currentCritRecordIndex = this.domain.currentGridResults.length - 1;
                }
                this.setRecord( data.commCrit, this.Scope );
            }
        } );
    }

    preventWarningMessageClickOk () {
        switch ( this.warningMessage ) {
            case this.vari[0].ENTER_CRIT_CODE_BEFORE_CONTINUING:
                setTimeout( "$( '#critCode' ).focus()", 10 );
                break;
            default:
                break;
        }
    }

    softWarningMessageClickYes () {
        switch ( this.warningYesNoMessage ) {
            case this.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION:
                this.saveDataToDb();
                break;
            case this.vari[0].DELETE_RECORD_CONFIRM:
                this.deleteDataFromDb();
                break;
            case this.vari[0].USE_COMM_HISTORY:
                this.saveDataToDb("T");
                break;
            default: {
                let self = this;
                let index = this.domain.savedDataWarningMsgs.findIndex( function ( element ) {
                    return element[0] == self.domain.focusId;
                } );

                if ( index > -1 ) {
                    this.domain.savedDataWarningMsgs.splice( index, 1 );
                    this.domain.userAcceptedWarnings.push( this.domain.focusId );
                }
                this.showNextWarningMessage();
                break;
            }
        }
    }

    softWarningMessageClickNo () {
        switch ( this.warningYesNoMessage ) {
            case this.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION:
                break;
            case this.vari[0].USE_COMM_HISTORY:
                this.saveDataToDb("F");
                break;
            default:
                this.doFocus();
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
            angular.element( '#commonCalibrationParentWarningModal' ).modal( 'show' );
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
                angular.element( '#commonCalibrationParentWarningModal' ).modal( 'show' );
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
            angular.element( '#commonCalibrationYesNoParentWarningModal' ).modal( 'show' );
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

    // eslint-disable-next-line no-dupe-class-members
    checkIfHeaderValuesEmpty () {
        $log.info( "checkIfHeaderValuesEmpty" );
        if ( !this.domain.headerData || this.isEmptyOrNull( this.domain.headerData.critCode ) ) {
            return true;
        }
        return false;
    }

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
        if ( goingToState == "app.commoncalibration.commoncalibrationdetail"
            || goingToState == "app.commoncalibration.commoncalibrationreview" ) {
            return false;
        }
        return true;
    }
}

export default CommonCalibrationController;
