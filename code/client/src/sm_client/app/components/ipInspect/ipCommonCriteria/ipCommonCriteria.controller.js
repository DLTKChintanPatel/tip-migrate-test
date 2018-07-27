// LINT_TAG A1E1D5EAD4520ADE82BA5A4E94766C4E04EF22040089507314DD7E6A84ED0F5
'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';

class IpCommonCriteriaController extends IpInspectController {
    constructor ( name, dataService, $state, ipcommoncriteriadomain, ipinspectdomain, shopfloorexecutiondomain, ipCommonCriteriaService, $stateParams, $q, $scope, $location, $timeout ) {
        super( name, dataService, ipinspectdomain, ipCommonCriteriaService, $state, $stateParams, $q, $scope, $timeout );
        this.domain = ipcommoncriteriadomain;
        this.ipdomain = ipinspectdomain;
        this.sfedomain = shopfloorexecutiondomain;
        this.ipCommonCriteriaService = ipCommonCriteriaService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.critCodeScope = $scope;
        this.vari = this.dataService.returnLanguage();

        this.ipdomain.showIpInspectHeader = false;
        if ( this.sfedomain ) {
            this.sfedomain.showSfeHeader = false;
        }

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.getIpSetup();
    }

    getIpSetup () {
        if ( !this.domain.ipSetup ) {
            this.dataService.getIpSetup( {} ).then( data => {
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( "#ipCommonCriteriaParentWarningModal" ).modal( "show" );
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
        this.updateHeaderInfo( record );
        this.critCodeScope.$broadcast( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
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
            angular.element( "#ipCommonCrriteParentWarningModal" ).modal( "show" );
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
        this.critCodeScope.$broadcast( 'CREATE_NEW_CRIT' );
    }

    deleteRecord () {
        if ( this.canDeleteRecord() ) {
            this.warningYesNoMessage = this.vari[0].ARE_YOU_SURE_YOU_WANT_TO_DELETE_THIS_RECORD;
            angular.element( '#ipCommonCriteriaYesNoParentWarningModal' ).modal( 'show' );
        }
    }

    deleteDataFromDb () {
        if ( !this.domain.newRecord ) {
            let params = {
                "critCode":     this.domain.selectedRow.critCode,
                "businessUnit": this.domain.selectedRow.businessUnit
            };
            this.ipCommonCriteriaService.deleteIpCommonCriteria( { params } ).then( data => {
                if ( data.message ) {
                    this.ipCommonCriteriaWarningMessage = this.vari[0][data.message] || data.message;
                    this.focusId = null;
                    angular( '#ipCommonCriteriaWarningMess' ).modal( 'show' );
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
                    this.$state.go( "app.specificcriteria.specificcriterialist" );
                }
            } );
        } else {
            this.cancelNewRecord();
        }
    }

    cancelRecordChanges () {
        this.domain.modifiedCritRecord = null;
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
        this.domain.recordCreationInProcess = false;
        this.critCodeScope.$broadcast( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    newRecord () {
        return {
            "critStatus":      "",
            "measurementType": this.domain.ipSetup && this.domain.ipSetup.sampMthdDflt ? this.domain.ipSetup.sampMthdDflt : null,
            "aql":             this.domain.ipSetup && this.domain.ipSetup.aqlDflt ? this.domain.ipSetup.aqlDflt : null,
            "inspectionLevel": this.domain.ipSetup && this.domain.ipSetup.inspLevelDflt ? this.domain.ipSetup.inspLevelDflt : null,
            "units2":          this.domain.ipSetup && this.domain.ipSetup.defUnits ? this.domain.ipSetup.defUnits : null,
            "classification":  this.domain.ipSetup && this.domain.ipSetup.dfltClassification ? this.domain.ipSetup.dfltClassification : null,
            "firstarticle":    this.domain.ipSetup && this.domain.ipSetup.dfltFirstarticle === 'T' ? 'T' : 'F',
            "lotByLot":        this.domain.ipSetup && this.domain.ipSetup.dfltLotByLot === 'T' ? 'T' : 'F',
            "rework":          this.domain.ipSetup && this.domain.ipSetup.dfltRework === 'T' ? 'T' : 'F',
            "engineering":     this.domain.ipSetup && this.domain.ipSetup.dfltEngineering === 'T' ? 'T' : 'F'
        };
    }

    cancelNewRecord () {
        this.domain.selectedListRow = null;
        this.domain.editingRecord = false;
        this.domain.newRecord = false;
    }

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

    deleteRecord () {
        if ( this.domain.selectedListRow && this.domain.selectedListRow.critSn > 0 ) {
            let params = {
                "critSn":       this.domain.selectedListRow.critSn,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };
            this.dataService.deleteIpCriteria( params ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( "#specCriteriaParentWarningModal" ).modal( "show" );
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
                    //this.$state.go("app.specificcriteria.specificcriterialist");
                }
            } );
        }
    }

    saveRecord () {
        this.critCodeScope.$broadcast( 'UPDATE_DOMAIN_OBJ' );
        if ( this.domain.modifiedCritRecord ) {
            this.domain.modifiedCritRecord.instText = this.removeHeadAndBodyTagsFromHTML( this.domain.modifiedCritRecord.instText );
            this.domain.modifiedCritRecord.reviewText = this.removeHeadAndBodyTagsFromHTML( this.domain.modifiedCritRecord.reviewText );
            if ( this.domain.recordCreationInProcess ) {
                this.mergeHeaderInfoToDataToBeSaved( this.domain.headerData, this.domain.modifiedCritRecord );
                if ( !this.domain.modifiedCritRecord.critCode || this.domain.modifiedCritRecord.critCode.trim() == '' ) {
                    this.warningMessage = this.vari[0].ENTER_CRIT_CODE_BEFORE_CONTINUING;
                    angular.element( "#specCriteriaParentWarningModal" ).modal( "show" );
                    return;
                } else if ( this.checkIfHeaderValuesEmpty() ) {
                    this.warningYesNoMessage = this.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION;
                    angular.element( "#specCriteriaYesNoParentWarningModal" ).modal( "show" );
                    return;
                }
            }
            this.domain.userAcceptedWarnings = [];
            this.saveDataToDb();
        }
    }

    saveDataToDb () {
        $log.info( "saveDataToDb" );
        let params = {
            "critRecord":           this.domain.modifiedCritRecord,
            "businessUnit":         this.userData.businessUnit,
            "isCreating":           ( this.domain.modifiedCritRecord.ipCommCritPk != 0 && this.domain.modifiedCritRecord.ipCommCritPk > 0 ) ? false : true,
            "isUpdating":           this.domain.modifiedCritRecord.ipCommCritPk > 0 ? true : false,
            "userAcceptedWarnings": this.domain.userAcceptedWarnings
        };
        this.dataService.saveIpCommonCriteriaRecord( params ).then( data =>{
            $log.info( "saveDataToDb result: ", data );
            if ( data.data.message ) {
                if ( data.data.message == "DUPLICATE_CRITERIA_RECORD" ) {
                    this.warningMessage = this.vari[0][data.data.message];
                    angular.element( "#specCriteriaParentWarningModal" ).modal( "show" );
                } else if ( data.data.message == "IP_CRIT_NOT_FOUND" ) {
                    this.warningMessage = this.vari[0][data.data.message];
                    angular.element( "#specCriteriaParentWarningModal" ).modal( "show" );
                } else {
                    this.saveFunc = this.saveDataToDb;
                    this.handleValidationErrors( data.data.message );
                }
            } else {
                // this.domain.modifiedCritRecord = null;
                if ( params.isUpdating ) {
                    this.domain.currentGridResults[this.domain.currentCritRecordIndex] = data.data.critRecord;
                } else {
                    this.domain.currentGridResults.push( data.data.critRecord );
                    this.domain.currentCritRecordIndex = this.domain.currentGridResults.length - 1;
                }
                this.setRecord( data.data.critRecord, this.Scope );
            }
        } );
    }

    preventWarningMessageClickOk () {
        switch ( this.warningMessage ) {
            case this.vari[0].ENTER_CRIT_CODE_BEFORE_CONTINUING:
                setTimeout( "$( '#critCode' ).focus()", 10 );
                break;
            case this.vari[0].IP_CRIT_EXIST:
                setTimeout( "$( '#operationCode' ).focus()", 10 );
            default:
                break;
        }
    }

    softWarningMessageClickYes () {
        switch ( this.warningYesNoMessage ) {
            case this.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION:
                this.saveDataToDb();
                break;
            case this.vari[0].ARE_YOU_SURE_YOU_WANT_TO_DELETE_THIS_RECORD:
                this.deleteDataFromDb();
                break;
            default:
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

    softWarningMessageClickNo () {
        switch ( this.warningMessage ) {
            case this.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION:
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
            angular.element( '#ipCommonCrriteParentWarningModal' ).modal( 'show' );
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
                angular.element( '#ipCommonCrriteParentWarningModal' ).modal( 'show' );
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
            angular.element( '#ipCommonCrriteYesNoParentWarningModal' ).modal( 'show' );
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
}

export default IpCommonCriteriaController;
