// LINT_TAG 433C3838420D9EB9A771746D869E5FBE2FFB7A2CB875C0EB3F5503D76AD6D91C
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { openAuditTypeFindForm } from '../../common/auditTypeFindForm/auditTypeFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class AmSpecificCriteriaController extends ComponentController {
    constructor ( name, dataService, amspecificcriteriadomain, amSpecificCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super( name, dataService, $state, $q, $scope, amspecificcriteriadomain);
        this.domain = amspecificcriteriadomain;
        this.amSpecificCriteriaService = amSpecificCriteriaService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.critCodeScope = $scope;
        this.$state = $state;
        this.vari = this.dataService.returnLanguage();

        this.domain.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.domain.supplierMRUValues = this.dataService.getMRUList("supplierMRU");

        this.domain.allAttachmentBarSettings = [];

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        super.activate();

        this.domain.accessType = this.userData.menuAccessMap.AMfrmAmCriteria389.accessType;
        this.domain.isScreenReadOnly =  this.domain.accessType == 'E' ? false : true;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    isCreateDeleteDisable() {
        return this.domain.isScreenReadOnly || this.domain.createNewDisable;
    }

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
        this.domain.headerData.businessUnit = critRecord ? critRecord.businessUnit : "";
        this.domain.headerData.auditType = critRecord ? critRecord.auditType : "";
        this.domain.headerData.location = critRecord ? critRecord.location : "";
        this.domain.headerData.siteCode = critRecord ? critRecord.siteCode : "";
        this.domain.headerData.partNumber = critRecord ? critRecord.partNumber : "";
        this.domain.headerData.supplier = critRecord ? critRecord.supplier : "";
    }

    checkIfUnsavedDataAvailable () {
        this.critCodeScope.$broadcast( 'UPDATE_DOMAIN_OBJ' );
        if ( this.domain.modifiedCritRecord && Object.keys( this.domain.modifiedCritRecord ).length > 0 ) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element( "#amSpecificCriteriaParentWarningModal" ).modal( "show" );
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
        this.critCodeScope.$broadcast( 'CREATE_NEW_CRIT' );
        this.$state.go('app.amspecificcriteria.amspecificcriteriadetail');
    }

    deleteRecord () {
        if ( !this.domain.deleteDisable && !this.domain.recordCreationInProcess && this.domain.selectedListRow ) {
            this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            angular.element( '#amSpecificCriteriaYesNoParentWarningModal' ).modal( 'show' );
        }
    }

    deleteDataFromDb () {
        if ( !this.domain.deleteDisable && !this.domain.recordCreationInProcess && this.domain.selectedListRow ) {
            let params = {
                "amCriteria":     this.domain.selectedListRow,
                "businessUnit":   this.userData.businessUnit,
                "memoText":       this.domain.memoText,
                "memoTextEdited": this.domain.memoTextEdited,
                "isDeleting":     true,
                "histReactivate": this.domain.histReactivate
            };
            this.amSpecificCriteriaService.deleteAmSpecificCriteria( params ).then( data => {
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] || data.message;
                    this.focusId = null;
                    angular.element( '#amSpecificCriteriaParentWarningModal' ).modal( 'show' );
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
                    this.$state.go( 'app.amspecificcriteria.amspecificcriterialist' );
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

    copySpecificCriterion ( specificCriterion ) {
        let newSpecificCriterion = {};
        for ( let key in specificCriterion ) {
            newSpecificCriterion[key] = specificCriterion[key];
        }
        return newSpecificCriterion;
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
            this.domain.modifiedCritRecord.instText = this.removeHeadAndBodyTagsFromHTML( this.domain.modifiedCritRecord.instText );
            this.domain.modifiedCritRecord.reviewText = this.removeHeadAndBodyTagsFromHTML( this.domain.modifiedCritRecord.reviewText );
            if ( this.domain.recordCreationInProcess ) {
                this.mergeHeaderInfoToDataToBeSaved( this.domain.headerData, this.domain.modifiedCritRecord );
                if ( !this.domain.modifiedCritRecord.critCode || this.domain.modifiedCritRecord.critCode.trim() == '' ) {
                    this.warningMessage = this.vari[0].ENTER_CRIT_CODE_BEFORE_CONTINUING;
                    angular.element( "#amSpecificCriteriaParentWarningModal" ).modal( "show" );
                    return;
                }
                if ( !this.domain.headerData.auditType && !this.domain.headerData.partNumber && !this.domain.headerData.supplier && !this.domain.headerData.location) {
                    this.warningMessage = this.vari[0].INVALID_CRITERIA_HEADER;
                    angular.element( "#amSpecificCriteriaParentWarningModal" ).modal( "show" );
                    return;
                }

                // else if ( this.checkIfHeaderValuesEmpty() ) {
                //     this.warningYesNoMessage = this.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION;
                //     angular.element( "#amSpecificCriteriaYesNoParentWarningModal" ).modal( "show" );
                //     return;
                // }
            }
            this.domain.userAcceptedWarnings = [];

            if (this.domain && this.domain.headerData && this.domain.headerData.partNumber) {
                this.dataService.addMRUEntry('partNumberMRU', this.domain.headerData.partNumber);
            }
            if (this.domain && this.domain.headerData && this.domain.headerData.supplier) {
                this.dataService.addMRUEntry('supplierMRU', this.domain.headerData.supplier);
            }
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

    saveDataToDb () {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            $log.info( "saveDataToDb" );
            let params = {
                "amCriteria":     this.domain.modifiedCritRecord,
                "businessUnit":   this.userData.businessUnit,
                "memoText":       this.domain.memoText,
                "memoTextEdited": this.domain.memoTextEdited,
                "isDeleting":     false,
                "histReactivate": this.domain.histReactivate
            };
            this.amSpecificCriteriaService.saveAmSpecificCriteria( params ).then( data =>{
                $log.info( "saveDataToDb result: ", data );
                if ( data.message ) {
                    if ( data.message == "DUPLICATE_CRITERIA_RECORD" ) {
                        this.warningMessage = this.vari[0][data.message];
                        angular.element( "#amSpecificCriteriaParentWarningModal" ).modal( "show" );
                    } else if ( data.message == "AM_CRIT_NOT_FOUND" ) {
                        this.warningMessage = this.vari[0][data.message];
                        angular.element( "#amSpecificCriteriaParentWarningModal" ).modal( "show" );
                    } else if (data.message == "USE_AM_SPECIFIC_HISTORY") {
                        this.warningYesNoMessage = this.vari[0][data.message];
                        angular.element('#duplicateCritWarningYesNoModal').modal('show');
                    } else {
                        this.saveFunc = this.saveDataToDb;
                        this.handleValidationErrors( data.message );
                    }
                } else {
                    // this.domain.modifiedCritRecord = null;
                    if ( params.amCriteria.amCommCritPk ) {
                        let index = this.domain.criteriaGridData.indexOf( this.domain.selectedListRow );
                        if ( index != -1 ) {
                            this.domain.criteriaGridData[index] = data.amCriteria;
                        }
                        this.domain.currentGridResults[this.domain.currentCritRecordIndex] = data.amCriteria;
                    } else {
                        // this.domain.criteriaGridData.push( data.critRecord );
                        this.domain.currentGridResults.push( data.amCriteria );
                        this.domain.currentCritRecordIndex = this.domain.currentGridResults.length - 1;
                    }
                    this.setRecord( data.amCriteria, this.Scope );
                }
            } );
        });
    }

    reactivateRecord () {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].SPECIFIC_CRITERIA);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateCrit();
                }
            });
    }

    reactivateCrit () {
        $log.info( "reactivateCrit" );
        let params = {
            "amCriteria":     this.domain.query.active ? this.domain.modifiedCritRecord : this.domain.selectedListRow,
            "businessUnit":   this.userData.businessUnit,
            "memoText":       this.domain.memoText,
            "memoTextEdited": this.domain.memoTextEdited,
            "isDeleting":     false,
            "histReactivate": 'Y'
        };
        this.amSpecificCriteriaService.saveAmSpecificCriteria( params ).then( data =>{
            $log.info( "reactivateCrit result: ", data );
            if ( data.message ) {
                this.warningMessage = this.vari[0][data.message];
                angular.element( "#amSpecificCriteriaParentWarningModal" ).modal( "show" );
            } else {
                if (this.domain.query.active) {
                    this.domain.currentGridResults.push( data.auditCommonCriteria );
                    this.domain.currentCritRecordIndex = this.domain.currentGridResults.length - 1;
                    this.setRecord( data.auditCommonCriteria, this.Scope );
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
                    if (this.domain.currentGridResults.length > 0) {
                        this.setRecord(this.domain.currentGridResults[0]);
                    } else {
                        this.domain.selectedListRow = null;
                    }
                }
            }
        });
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
            default:
            {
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
        switch ( this.warningMessage ) {
            case this.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION:
                break;
            default:
                this.doFocus();
                break;
        }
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
            angular.element( '#amSpecificCriteriaParentWarningModal' ).modal( 'show' );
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
                angular.element( '#amSpecificCriteriaParentWarningModal' ).modal( 'show' );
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
            angular.element( '#amSpecificCriteriaYesNoParentWarningModal' ).modal( 'show' );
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

    updateButtons () {
        // $( '#createNewCritButton' ).prop( 'disabled', this.domain.createNewDisable );
        // $( '#deleteRecordButton' ).prop( 'disabled', this.domain.deleteDisable );
        // $( '#saveRecordButton' ).prop( 'disabled', this.domain.saveDataDisable );
        // $( '#cancelRecordChangesButton' ).prop( 'disabled', this.domain.saveDataDisable );
    }

    checkGoingToStateToSaveModifiedData () {
        let goingToState = super.getGoingToState();
        if ( goingToState == "app.amspecificcriteria.amspecificcriteriadetail"
            || goingToState == "app.amspecificcriteria.amspecificcriteriareview" ) {
            return false;
        }
        return true;
    }

    openPartNumberFind() {
        if (this.domain.recordCreationInProcess) {
            openPartNumberFindForm(this, true);
        }
    }

    partNumberFindFormGridClickOK ( row ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (row && row[0].partNumber) {
            this.domain.headerData.partNumber = row[0].partNumber;
        }
    }

    openLocationFind() {
        if (this.domain.recordCreationInProcess) {
            angular.element( '#locationQuery' ).modal( 'show' );
            let lookupParams = {
                "moduleType": "AM"
            };
            openLocationFindForm(this, lookupParams, false);
        }
    }

    locationFindFormGridClickOK ( row ) {
        angular.element( '#locationQuery' ).modal( 'hide' );
        if (row && row[0].locateCode) {
            this.domain.headerData.location = row[0].locateCode;
        }
    }

    openAuditTypeFind() {
        if (this.domain.recordCreationInProcess) {
            angular.element( '#auditTypeQuery' ).modal( 'show' );
            openAuditTypeFindForm(this, false);
        }
    }

    auditTypeFindFormGridClickOK ( row ) {
        angular.element( '#auditTypeQuery' ).modal( 'hide' );
        if (row ) {
            this.domain.headerData.auditType = row.auditTypeCode;
        }
    }

    openSupplierFind() {
        if (this.domain.recordCreationInProcess) {
            angular.element( '#supplierQuery' ).modal( 'show' );
            openSupplierFindForm(this);
        }
    }

    supplierFindFormGridClickOK ( row ) {
        angular.element( '#supplierQuery' ).modal( 'hide' );
        if (row) {
            this.domain.headerData.supplier = row.supplierNumber;
        }
    }

    validateSupplier() {
        if (this.domain.recordCreationInProcess) {
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "supplier":     this.domain.headerData.supplier
        };
        let self = this;
        this.dataService.getSupplierName(params).then(data => {
            $log.info("getSupplierName result: ", data);
            self.domain.siteCodeList = data.data.siteCodeList ? data.data.siteCodeList : [];
            if (self.domain.siteCodeList && self.domain.headerData.siteCode && self.domain.siteCodeList.indexOf(self.domain.headerData.siteCode) < 0) {
                self.domain.headerData.siteCode = "";
            }
        });
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit":   this.userData.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown(this, caption, params);
        }
    }
}

export default AmSpecificCriteriaController;
