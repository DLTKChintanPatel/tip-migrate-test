// LINT_TAG 1E9DB2ADF704B5CFAE708939C9370ED14F721DF0BC12BE39C07B2653A239E64A
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../grid/grid.controller';

import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
import { openProcessCodeFindForm } from '../../common/processCodeFindForm/processCodeFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openCustomerFindForm } from '../../common/customerFindForm/customerFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
// import GridController from '../grid/grid.controller';
// import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';
// import { openReassignModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';

var inputElem = null;

class SpecificCriteriaController extends ComponentController {
    constructor ( name, dataService, specificcriteriadomain, specificcriteriaservice, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService ) {
        super( name, dataService, $state, $q, $scope, specificcriteriadomain);
        this.domain = specificcriteriadomain;
        this.Scope = $scope.vm;
        this.critCodeScope = $scope;
        this.$state = $state;
        this.timeout = $timeout;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.specificCriteriaService = specificcriteriaservice;
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain.requiredToolsList = [];
        this.domain.requiredToolChanged = false;
        this.vari = this.dataService.returnLanguage();
        this.domain.allAttachmentBarSettings = [];
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
        // this.specificcriteriadomain = specificcriteriadomain
        this.$timeout = $timeout;
        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
        let self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            self.specCritWizListGridConfig = self.getSpecCritWizListGridConfig( );
        } );
        this.lookupObj = {
            "partNumber":    "PART_NUMBER",
            "operationCode": "OPERATION_CODE",
            "processCode":   "PROCESS_CODE"
        };

        if (!this.$state.previousState.name.includes("app.specificcriteria") && !this.$state.previousState.name.includes("app.workinstruction")) {
            this.domain.ipSetup = null;
        }
        this.getIpPwAdmin();
        this.getIpSetup();
        this.gridCanEdit = false;
        this.specCritWizList = [];
        this.specCritWizListGridContainer = this.enums.SPEC_CRIT_WIZ_LIST_GRID_CONTAINER;
        this.specCritWizListGridConfig = this.getSpecCritWizListGridConfig();
        this.specCritWizListGenericName = this.enums.SPEC_CRIT_WIZ_LIST_GENERIC_NAME;

        this.newSpecCritList = [];
        this.newSpecCritGridContainer = this.enums.NEW_SPEC_CRIT_WIZ_LIST_GRID_CONTAINER;
        this.newSpecCritGridConfig = this.getNewSpecCritWizListGridConfig();
        this.newSpecCritGenericName = this.enums.NEW_SPEC_CRIT_WIZ_LIST_GENERIC_NAME;

        this.prevSpecCritList = [];
        this.prevSpecCritGridContainer = this.enums.PREV_SPEC_CRIT_WIZ_LIST_GRID_CONTAINER;
        this.prevSpecCritGridConfig = this.getPrevSpecCritWizListGridConfig();
        this.prevSpecCritGenericName = this.enums.PREV_SPEC_CRIT_WIZ_LIST_GENERIC_NAME;
        this.isCritCreated = false;

        this.domain.disableCopyHeader = true;

        this.showError = false;

        if (this.userData.restrictCustomer) {
            this.domain.headerData.customerNumber = this.userData.restrictCustomer;
        }
        this.setReadOnlyFlags();
        this.validateUnAuthorizedAccess("IPfrmIpCriteria121");
    }

    getRequiredToolsGridList(record) {
        let params = {
            "critSn":       record.critSn,
            "critCode":     record.critCode,
            "critRev":      record.critRev,
            "businessUnit": record.businessUnit
        };
        this.dataService.getIpCriteriaReqToolList(params).then(result => result.data).then(res => {
            if (res.message) {
                this.showWarningMessage(res.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.requiredToolsList = res.ipCritRequiredToolsList ? res.ipCritRequiredToolsList : [];
            }
        });
    }

    isSaveDisabled () {
        return this.checkSaveDataFlag() || this.domain.requiredToolChanged;
    }

    getIpSetup () {
        if ( !this.domain.ipSetup ||  !this.domain.ipSetup.ipsetupSn ) {
            this.dataService.getIpSetup( {} ).then( data => {
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( "#specCriteriaParentWarningModal" ).modal( "show" );
                } else {
                    this.domain.ipSetup = data.data.ipSetup;
                }
            } );
            this.updateHeaderInfo();
        }
    }

    getIpPwAdmin () {
        if ( !this.domain.ipPwadmin) {
            this.dataService.getIPPwAdmin().then( data => {
                $log.info( "getIpPwAdmin: ", data );
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( '#specCriteriaParentWarningModal' ).modal( 'show' );
                } else {
                    this.domain.ipPwadmin = data.data.ipPwadmin;
                }
            } );
        }
    }

    setRecord ( record, scope ) {
        this.domain.modifiedCritRecord = null;
        this.domain.selectedListRow = record;
        this.domain.recordCreationInProcess = false;
        this.domain.deleteDisable = this.domain.accessType != "E" ? true : false;
        this.domain.createNewDisable = this.domain.accessType != "E" ? true : false;
        this.domain.headerDisable = this.domain.accessType != "E" ? true : false;
        this.updateHeaderInfo( record );
        this.checkCustomTolerance();
        this.critCodeScope.$broadcast( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    checkIfUnsavedDataAvailable () {
        this.critCodeScope.$broadcast( 'UPDATE_DOMAIN_OBJ' );
        if ( this.domain.modifiedCritRecord && Object.keys( this.domain.modifiedCritRecord ).length > 0 ) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element( "#specCriteriaParentWarningModal" ).modal( "show" );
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

    openOperationFind () {
        this.findFormTarget = 'main';
        let findFormParams = {};
        findFormParams.appliesTo = [];
        findFormParams.appliesTo.push( "APPLIES_TO_IP" );
        openOperationFindForm( this, findFormParams );
        angular.element( '#OperationFind' ).modal( 'show' );
    }

    openCopyCriteriaOperationFind () {
        this.findFormTarget = 'copyCriteria';
        let findFormParams = {};
        findFormParams.appliesTo = [];
        findFormParams.appliesTo.push( "APPLIES_TO_IP" );
        openOperationFindForm( this, findFormParams );
        angular.element( '#OperationFind' ).modal( 'show' );
    }

    openNewHeaderOperationFind () {
        this.findFormTarget = 'newHeader';
        let findFormParams = {};
        findFormParams.appliesTo = [];
        findFormParams.appliesTo.push( "APPLIES_TO_IP" );
        openOperationFindForm( this, findFormParams );
        angular.element( '#OperationFind' ).modal( 'show' );
    }

    selectOperationFind ( rowData ) {
        angular.element( '#OperationFind' ).modal( 'hide' );
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].operationCode) {
            if (this.findFormTarget == 'main') {
                this.domain.headerData.operationCode = rowData[0].operationCode;
            } else if (this.findFormTarget == 'copyCriteria') {
                this.copyWizQuery.operationCode = rowData[0].operationCode;
            } else if (this.findFormTarget == 'newHeader') {
                this.newHeaderObj.operationCode = rowData[0].operationCode;
            }
        }
    }

    openProcessCodeFindForm () {
        if (this.userData.consolidatedSecurityGroup.itarAllowFindProcessForm == 'T') {
            this.findFormTarget = 'main';
            angular.element( '#processCodeQuery' ).modal( 'show' );
            openProcessCodeFindForm( this );
        } else {
            this.messageDialogBoxService.show(this.vari[0].SECURITY_GROUP_PREVILEGES_ITAR_RESTRICTED, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    openCopyCriteriaProcessCodeFindForm () {
        if (this.userData.consolidatedSecurityGroup.itarAllowFindProcessForm == 'T') {
            this.findFormTarget = 'copyCriteria';
            angular.element( '#processCodeQuery' ).modal( 'show' );
            openProcessCodeFindForm( this );
        } else {
            this.messageDialogBoxService.show(this.vari[0].SECURITY_GROUP_PREVILEGES_ITAR_RESTRICTED, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    openNewHeaderProcessCodeFindForm () {
        if (this.userData.consolidatedSecurityGroup.itarAllowFindProcessForm == 'T') {
            this.findFormTarget = 'newHeader';
            angular.element( '#processCodeQuery' ).modal( 'show' );
            openProcessCodeFindForm( this );
        } else {
            this.messageDialogBoxService.show(this.vari[0].SECURITY_GROUP_PREVILEGES_ITAR_RESTRICTED, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    processCodeFindFormGridClickOK ( selectedRow ) {
        angular.element( '#processCodeQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow.length > 0 && selectedRow[0] && selectedRow[0].processCode) {
            if (this.findFormTarget == 'main') {
                this.domain.headerData.processCode = selectedRow[0].processCode;
            } else if (this.findFormTarget == 'copyCriteria') {
                this.copyWizQuery.processCode = selectedRow[0].processCode;
            } else if (this.findFormTarget == 'newHeader') {
                this.newHeaderObj.processCode = selectedRow[0].processCode;
            }
        }
    }

    openDefectLocationFindForm() {
        openDefectLocationFindForm();
    }

    openPartFind () {
        this.findFormTarget = 'main';
        openPartNumberFindForm( this, true );
    }

    openCopyCriteriaPartFind () {
        this.findFormTarget = 'copyCriteria';
        openPartNumberFindForm( this, true );
    }

    openNewHeaderPartFind () {
        this.findFormTarget = 'newHeader';
        openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].partNumber) {
            if (this.findFormTarget == 'main') {
                this.domain.headerData.partNumber = rowData[0].partNumber;
                if (this.domain.ipSetup.ignorePartRev != 'T') {
                    this.domain.headerData.partRevision = rowData[0].partRevision;
                }
            } else if (this.findFormTarget == 'copyCriteria') {
                this.copyWizQuery.partNumber = rowData[0].partNumber;
                //this.copyWizQuery.partRevision = rowData[0].partRevision;
            } else if (this.findFormTarget == 'newHeader') {
                this.newHeaderObj.partNumber = rowData[0].partNumber;
                if (this.domain.ipSetup.ignorePartRev != 'T') {
                    this.newHeaderObj.partRevision = rowData[0].partRevision;
                }
            }
        }
    }

    populateForPartNumber () {
        if (this.domain.ipSetup.ignorePartRev != 'T') {
            let params = {
                "partNumber":   this.domain.headerData.partNumber,
                "businessUnit": this.userData.businessUnit,
            };
            this.dataService.getItemMaster(params).then(result => result.data).then(data => {
                if (!data.message && data.itemMaster) {
                    this.domain.headerData.partRevision = data.itemMaster.partRevision;
                }
            });
        }
    }

    populateNewHeaderForPartNumber () {
        if (this.domain.ipSetup.ignorePartRev != 'T') {
            let params = {
                "partNumber":   this.newHeaderObj.partNumber,
                "businessUnit": this.userData.businessUnit,
            };
            this.dataService.getItemMaster(params).then(result => result.data).then(data => {
                if (!data.message && data.itemMaster) {
                    this.newHeaderObj.partRevision = data.itemMaster.partRevision;
                }
            });
        }
    }

    openCustomerFindForm () {
        angular.element( '#customerQuery' ).modal( 'show' );
        openCustomerFindForm( this );
    }

    customerFindFormGridClickOK ( selectedRow ) {
        angular.element( '#customerQuery' ).modal( 'hide' );
        this.domain.headerData.customerNumber = selectedRow[0].customer;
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
                } else if (this.checkIfNoMethodSpecified()) {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_A_VALID_SAMPLE_METHOD_BEFORE_CONTINUING;
                    angular.element("#specCriteriaParentWarningModal").modal("show");
                    return;
                } else if (this.checkIfNoQuantityOrPercentageSpecified()) {
                    if (this.domain.modifiedCritRecord.planCode == 'F') {
                        this.warningMessage = this.vari[0].SPECIFY_A_VALID_SAMPLING_QUANTITY;
                    } else {
                        this.warningMessage = this.vari[0].SPECIFY_A_VALID_SAMPLING_PERCENTAGE;
                    }
                    angular.element("#specCriteriaParentWarningModal").modal("show");
                    return;
                } else if ( this.checkIfHeaderValuesEmpty() ) {
                    this.warningYesNoMessage = this.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION;
                    angular.element( "#specCriteriaYesNoParentWarningModal" ).modal( "show" );
                    return;
                }
            } else {
                if (this.checkIfNoMethodSpecified()) {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_A_VALID_SAMPLE_METHOD_BEFORE_CONTINUING;
                    angular.element("#specCriteriaParentWarningModal").modal("show");
                    return;
                }
                if (this.checkIfNoQuantityOrPercentageSpecified()) {
                    if (this.domain.modifiedCritRecord.planCode == 'F') {
                        this.warningMessage = this.vari[0].SPECIFY_A_VALID_SAMPLING_QUANTITY;
                    } else {
                        this.warningMessage = this.vari[0].SPECIFY_A_VALID_SAMPLING_PERCENTAGE;
                    }
                    angular.element("#specCriteriaParentWarningModal").modal("show");
                    return;
                }
            }
            if (this.domain.modifiedCritRecord.preloadQtyType == 'S' && (!this.domain.modifiedCritRecord.numberRowsPerPiece || this.domain.modifiedCritRecord.numberRowsPerPiece < 1)) {
                this.warningMessage = this.getVariMessage('PLEASE_SPECIFY_THE_NUMBER_OF_ROWS_PER_PIECE');
                angular.element("#specCriteriaParentWarningModal").modal("show");
                return;
            }
            this.domain.userAcceptedWarnings = [];
            this.checkCustomTolerance(true);
        }
    }

    checkIfNoMethodSpecified () {
        return !this.domain.modifiedCritRecord.planCode ? true : false;
    }

    checkIfNoQuantityOrPercentageSpecified () {
        return (this.domain.modifiedCritRecord.planCode == 'F' || this.domain.modifiedCritRecord.planCode == '%') && (!this.domain.modifiedCritRecord.percentQty || this.domain.modifiedCritRecord.percentQty < 1 || Math.ceil(this.domain.modifiedCritRecord.percentQty) != this.domain.modifiedCritRecord.percentQty);
    }

    cancelEdit () {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.modifiedCritRecord = null;
            this.domain.saveDataDisable = true;
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = false;
            this.domain.recordCreationInProcess = false;
            this.domain.headerDisable = false;
            this.domain.headerData = {};
            this.domain.selectedListRow = angular.copy(this.domain.originalRecord);
            if (this.userData.restrictCustomer) {
                this.domain.headerData.customerNumber = this.userData.restrictCustomer;
            }
            this.critCodeScope.$broadcast( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
        });
    }

    createNewCrit () {
        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
        this.domain.selectedListRow = null;
        this.domain.recordCreationInProcess = true;
        if (this.domain.fromWorkInstruction) {
            this.$state.go("app.workinstruction.workinstructionspecificcriteria.workinstructionspeccritdetail", {}, { "reload": 'app.workinstruction.workinstructionspecificcriteria.workinstructionspeccritdetail' });
        } else {
            this.$state.go("app.specificcriteria.specificcriteriadetail", {}, { "reload": 'app.specificcriteria.specificcriteriadetail' });
        }
    }

    copyHeader() {
        this.critCodeScope.$broadcast( 'COPY_HEADER' );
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
        this.domain.headerData.operationCode = critRecord ? critRecord.operationCode : "";
        this.domain.headerData.partNumber = critRecord ? critRecord.partNumber : "";
        this.domain.headerData.processCode = critRecord ? critRecord.processCode : "";
        this.domain.headerData.stepOrder = critRecord ? critRecord.stepOrder : "";
        this.domain.headerData.stepOrderSub = critRecord ? critRecord.stepOrderSub : "";
        this.domain.headerData.customerNumber = critRecord ? critRecord.customerNumber : "";
        this.domain.headerData.critStatus = critRecord ? critRecord.critStatus : "";
        this.domain.headerData.partRevision = critRecord ? critRecord.partRevision : "";
    }

    mergeHeaderInfoToDataToBeSaved ( objToBeMerged, objToBeMergedWith ) {
        $log.info( "mergeHeaderInfoToDataToBeSaved" );
        Object.keys( objToBeMerged ).forEach( function ( key ) {
            objToBeMergedWith[key] = objToBeMerged[key];
        } );
        return objToBeMergedWith;
    }

    deleteRecord () {
        this.processingSpecificOrCommonCriteriaDelete(this, 'IP', this.domain.ipSetup.reqCritApproval,
            this.domain.ipSetup.approvalGroup, this.deleteIPRecord);
    }

    deleteIPRecord(self = this) {
        if (self.domain.selectedListRow && self.domain.selectedListRow.critSn > 0) {
            let params = {
                "critSn":       self.domain.selectedListRow.critSn,
                "businessUnit": self.domain.selectedListRow.businessUnit
            };
            self.dataService.deleteIpCriteria(params).then(data => {
                if (data.data.message) {
                    self.warningMessage = data.data.message;
                    angular.element("#specCriteriaParentWarningModal").modal("show");
                } else {
                    if (self.domain.criteriaGridData && self.domain.criteriaGridData.length > 0) {
                        let rowIndex = self.domain.criteriaGridData.indexOf(self.domain.selectedListRow);
                        if (rowIndex > -1) {
                            self.domain.criteriaGridData.splice(rowIndex, 1);
                        }
                    }
                    if (self.domain.currentGridResults && self.domain.currentGridResults.length > 0) {
                        let rowIndex = self.domain.currentGridResults.indexOf(self.domain.selectedListRow);
                        if (rowIndex > -1) {
                            self.domain.currentGridResults.splice(rowIndex, 1);
                        }
                    }
                    self.domain.selectedListRow = null;
                    self.domain.modifiedCritRecord = null;
                    self.updateHeaderInfo();
                    self.$state.go("app.specificcriteria.specificcriterialist", {}, { "reload": 'app.specificcriteria.specificcriterialist' });
                }
            });
        }
    }

    saveDataToDb () {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            if (this.domain.charDimPropertiesChanged) {
                this.prepareCharDimPropertiesForDB();
            }
            $log.info( "saveDataToDb" );
            if (this.domain.modifiedCritRecord.ipCriteriaPk == 0 && this.domain.headerData.partNumber) {
                this.dataService.addMRUEntry('partNumberMRU', this.domain.headerData.partNumber);
            }
            if (this.domain.modifiedCritRecord.ipCriteriaPk == 0 && this.domain.headerData.customerNumber) {
                this.dataService.addMRUEntry('customerNumberMRU', this.domain.headerData.customerNumber);
            }
            let params = {
                "critRecord":           angular.copy(this.domain.modifiedCritRecord),
                "businessUnit":         this.userData.businessUnit,
                "isCreating":           ( this.domain.modifiedCritRecord.ipCriteriaPk != 0 && this.domain.modifiedCritRecord.ipCriteriaPk > 0 ) ? false : true,
                "isUpdating":           this.domain.modifiedCritRecord.ipCriteriaPk > 0 ? true : false,
                "userAcceptedWarnings": this.domain.userAcceptedWarnings,
                "customElement":        this.domain.customDataEdited ? this.domain.segmentRecord : null
            };
            params.critRecord.requiredToolsList = this.domain.requiredToolsList;
            return this.dataService.saveIpCriteriaRecord( params ).then( data =>{
                let isSuccess = false;
                $log.info( "saveDataToDb result: ", data );
                if ( data.data.message ) {
                    if ( data.data.message == "IP_CRIT_EXIST" ) {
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
                    isSuccess = true;
                    let modifiedRowIndex = this.domain.criteriaGridData.findIndex(row => row.ipCriteriaPk == this.domain.modifiedCritRecord.ipCriteriaPk);
                    if ( params.isUpdating ) {
                        if (modifiedRowIndex > -1) {
                            this.domain.criteriaGridData[modifiedRowIndex] = data.data.critRecord;
                        }
                        this.domain.currentGridResults[this.domain.currentCritRecordIndex] = data.data.critRecord;
                    } else {
                        this.domain.criteriaGridData.push(data.data.critRecord);
                        this.domain.currentGridResults.push( data.data.critRecord );
                        this.domain.currentCritRecordIndex = this.domain.currentGridResults.length - 1;
                        // this.domain.criteriaGridData.push( data.data.critRecord );
                        // this.domain.headerDisable = false
                    }
                    // if ( params.isUpdating ) {
                    //     this.domain.criteriaGridData[this.domain.currentCritRecordIndex] = data.data.critRecord;
                    // } else {
                    //     this.domain.criteriaGridData.push( data.data.critRecord );
                    //     this.domain.currentCritRecordIndex = this.domain.criteriaGridData.length - 1;
                    //     this.domain.criteriaGridData.push(data.data.critRecord);
                    // }
                    this.setRecord( data.data.critRecord, this.Scope );
                }
                return isSuccess;
            } );
        });
    }

    preventWarningMessageClickOk () {
        switch ( this.warningMessage ) {
            case this.vari[0].ENTER_CRIT_CODE_BEFORE_CONTINUING:
                this.timeout(() => $( '#critCode' ).focus(), 10 );
                break;
            case this.vari[0].IP_CRIT_EXIST:
                this.timeout(() => $( '#operationCode' ).focus(), 10 );
                break;
            case this.getVariMessage('PLEASE_SPECIFY_THE_NUMBER_OF_ROWS_PER_PIECE'):
                this.timeout(() => $('#numberRowsPerPiece').focus(), 10);
                break;
            default:
                break;
        }
    }
    /*eslint-disable */
    softWarningMessageClickYes () {
        switch ( this.warningYesNoMessage ) {
            case this.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION:
                angular.element( "#specCriteriaYesNoParentWarningModal" ).modal( "hide" );
                this.domain.userAcceptedWarnings = [];
                this.saveDataToDb();
                break;
            case this.vari[0].DO_YOU_WANT_TO_SAVE_THIS_NEW_SET_CRITERIA:
                angular.element( "#specCriteriaYesNoParentWarningModal" ).modal( "hide" );
                this.createCritFromWizard();
                break;
            case this.vari[0].ARE_YOU_SURE_YOU_WANT_TO_CLOSE_WITHOUT_SAVING_THE_NEW_CRITERIA:
                    angular.element( "#specCriteriaYesNoParentWarningModal" ).modal( "hide" );
                angular.element( '#copyWizardModal' ).modal( 'hide' );
                break;
            default:
                let self = this;
                angular.element( "#specCriteriaYesNoParentWarningModal" ).modal( "hide" );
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
    /*eslint-enable */
    softWarningMessageClickNo () {
        switch ( this.warningMewarningYesNoMessagessage ) {
            case this.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION:
                break;
            case this.vari[0].ARE_YOU_SURE_YOU_WANT_TO_CLOSE_WITHOUT_SAVING_THE_NEW_CRITERIA:
                break;
            case this.vari[0].DO_YOU_WANT_TO_SAVE_THIS_NEW_SET_CRITERIA:
                this.initializeWizardObjs();
                break;
            default:
                this.doFocus();
                break;
        }
    }

    checkIfHeaderValuesEmpty () {
        if ( !this.domain.headerData || ( this.isEmptyOrNull( this.domain.headerData.partNumber ) && this.isEmptyOrNull( this.domain.headerData.operationCode )
            && this.isEmptyOrNull( this.domain.headerData.customerNumber ) && this.isEmptyOrNull( this.domain.headerData.partRevision ) &&
            this.isEmptyOrNull( this.domain.headerData.processCode ) && this.isEmptyOrNull( this.domain.headerData.stepOrder ) &&
            this.isEmptyOrNull( this.domain.headerData.stepOrderSub ) ) ) {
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
            angular.element( '#specCriteriaParentWarningModal' ).modal( 'show' );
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
                if ( valType == 'V' || valType == 'N') {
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
                angular.element( '#specCriteriaParentWarningModal' ).modal( 'show' );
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
            angular.element( '#specCriteriaYesNoParentWarningModal' ).modal( 'show' );
            return false;
        } else {
            // angular.element( '#specCriteriaYesNoParentWarningModal' ).modal( 'hide' );
            $log.info( "showNextWarn-save: ", this.domain.ipDto );
            this.saveFunc();
            return true;
        }
    }
    /*
    showNextWarningMessage () {
        if ( this.domain.savedDataWarningMsgs.length ) {
            let key = this.domain.savedDataWarningMsgs[0][0];
            let ekey = this.domain.savedDataWarningMsgs[0][1];
            let dkey = this.lookupObj[key];

            this.domain.focusId = key;
            let createWarningMessage = this.vari[0][ekey];
            this.warningYesNoMessage = createWarningMessage.replace( "%1%", this.vari[0][dkey] );
            angular.element( '#specCriteriaYesNoParentWarningModal' ).modal( 'show' );
            return false;
        } else {
            $log.info( "showNextWarn-save: ", this.domain.ipDto );
            this.saveFunc();
            return true;
        }
    }
    */
    doFocus () {
        if ( this.domain.focusId ) { //set focus for validation.
            setTimeout(()=>{
                $( '#' + this.domain.focusId ).focus();
                this.domain.focusId = "";
            }, 0);
        }
    }
    /*eslint-disable */
    checkIfHeaderValuesEmpty () {
        $log.info( "checkIfHeaderValuesEmpty" );
        if ( !this.domain.headerData || ( this.isEmptyOrNull( this.domain.headerData.partNumber ) && this.isEmptyOrNull( this.domain.headerData.operationCode )
        && this.isEmptyOrNull( this.domain.headerData.customerNumber ) && this.isEmptyOrNull( this.domain.headerData.partRevision ) &&
            this.isEmptyOrNull( this.domain.headerData.processCode ) && this.isEmptyOrNull( this.domain.headerData.stepOrder ) &&
            this.isEmptyOrNull( this.domain.headerData.stepOrderSub ) ) ) {
            return true;
        }
        return false;
    }
    /*eslint-enable */
    isEmptyOrNull ( fieldValue ) {
        if ( !fieldValue || fieldValue.trim() == "" ) {
            return true;
        }
    }

    dataChangedParentClass () {
        this.domain.saveDataDisable = false;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
    }

    checkGoingToStateToSaveModifiedData () {
        let goingToState = super.getGoingToState();
        if ( goingToState == "app.specificcriteria.specificcriteriadetail"
            || goingToState == "app.specificcriteria.specificcriteriareview"
            || goingToState == "app.specificcriteria.specificcriteriausage"
            || goingToState == "app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionspecificcriteria.sfeworkinstructionspeccritdetail"
            || goingToState == "app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionspecificcriteria.sfeworkinstructionspeccritreview"
            || goingToState == "app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionspecificcriteria.sfeworkinstructionspeccritusage") {
            return false;
        }
        return true;
    }

    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

    // Copy Wizard
    openCopyWizard() {
        this.copyWizQuery = {};
        angular.element("#copyWizardModal").modal("show");
        this.initializeWizardObjs();
    }

    initializeWizardObjs() {
        this.copyWizQuery = {};
        this.specCritWizList = [];
        this.newHeaderObj = {};
        this.selectedCritCopyFromList = [];
        this.isCritCreated = false;
        this.prevSpecCritList = [];
        this.newSpecCritList = [];
        $("#critQueryResultTab").hide();
        $("#newHeaderTab").hide();
        $("#copyCriteriaResultTab").hide();
        setTimeout(() => {
            angular.element("#fndContQuery").trigger("click");
        }, 100);
    }

    queryCriteria() {
        if (this.copyWizQuery.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.copyWizQuery.partNumber);
        }
        let params = {
            "operationCode": this.copyWizQuery.operationCode ? this.copyWizQuery.operationCode.toUpperCase() : "",
            "stepOrderSub":  this.copyWizQuery.stepOrderSub,
            "partNumber":    this.copyWizQuery.partNumber ? this.copyWizQuery.partNumber.toUpperCase() : "",
            "stepOrder":     this.copyWizQuery.stepOrder,
            "processCode":   this.copyWizQuery.processCode ? this.copyWizQuery.processCode.toUpperCase() : "",
            "partRevision":  this.copyWizQuery.partRevision ? this.copyWizQuery.partRevision.toUpperCase() : "",
            "businessUnit":  this.userData.businessUnit
        };
        this.dataService.getSpecificCriteriaList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#specCriteriaParentWarningModal").modal("show");
            } else {
                $("#critQueryResultTab").show();
                this.specCritWizList = [];
                this.newHeaderObj = {};
                this.selectedCritCopyFromList = [];
                this.isCritCreated = false;
                this.specCritWizList = data.data.ipCriteriaList ?  data.data.ipCriteriaList : [];
                setTimeout(() => {
                    angular.element("#fndContResultCopyFrom").trigger('click');
                }, 100);
                this.refreshQueryResultGrid();
            }
        });
    }

    refreshQueryResultGrid() {
        setTimeout(() => {
            getGridInstance(this.specCritWizListGridContainer).refresh();
            setTimeout(() => {
                getGridInstance(this.specCritWizListGridContainer).updateDimensions();
            }, 100);
        }, 50);
    }

    refreshCopyCritResultGrids() {
        setTimeout(() => {
            getGridInstance(this.newSpecCritGridContainer).refresh();
            getGridInstance(this.prevSpecCritGridContainer).refresh();
            setTimeout(() => {
                getGridInstance(this.newSpecCritGridContainer).updateDimensions();
                getGridInstance(this.prevSpecCritGridContainer).updateDimensions();
            }, 100);
        }, 50);
    }

    getSpecCritWizListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.selection = {
            "mode":               'multiple',
            "showCheckBoxesMode": 'none'
        };
        gridConfig.height = window.innerHeight - 205;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // self.domain.clear();
            this.selectedCritCopyFromList = e.selectedRowsData;
            this.prevSpecCritList = angular.copy(e.selectedRowsData);
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.specCritWizListGridContainer, this.specCritWizListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.specCritWizListGridContainer, this.specCritWizListGenericName, this.gridConfigList, this.vari[0], false );
        };
        return gridConfig;
    }

    getNewSpecCritWizListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0], this.showError );
        gridConfig.height = 400;
        gridConfig.stateStoring = initGridStateStoring( this, this.newSpecCritGridContainer, this.newSpecCritGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.newSpecCritGridContainer, this.newSpecCritGenericName, this.gridConfigList, this.vari[0], false );
        };
        return gridConfig;
    }

    getPrevSpecCritWizListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.stateStoring = initGridStateStoring( this, this.prevSpecCritGridContainer, this.prevSpecCritGenericName );
        gridConfig.height = 400;
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.prevSpecCritGridContainer, this.prevSpecCritGenericName, this.gridConfigList, this.vari[0], false );
        };
        return gridConfig;
    }

    openNewHeader() {
        if (this.selectedCritCopyFromList && this.selectedCritCopyFromList.length > 0) {
            $("#newHeaderTab").show();
            setTimeout(() => {
                angular.element("#fndContNewCopyTo").trigger('click');
            }, 100);
        } else {
            this.warningMessage = this.vari[0].SELECT_ATLEAST_ONE_CRITERIA_TO_PROCEED;
            angular.element("#specCriteriaParentWarningModal").modal("show");
        }
    }

    clearWizQuery () {
        this.copyWizQuery = {};
    }

    clearNewHeader() {
        this.newHeaderObj = {};
    }

    openCopyCritResult() {
        if (!this.validateNewHeaderEntry()) {
            this.warningMessage = this.vari[0].AT_LEAST_ONE_SPEC_CRIT_HEADER_VALUE_NEEDS_TO_BE_PROVIDED;
            angular.element("#specCriteriaParentWarningModal").modal("show");
        } else {
            $("#copyCriteriaResultTab").show();
            if (this.newHeaderObj.partNumber) {
                this.dataService.addMRUEntry('partNumberMRU', this.newHeaderObj.partNumber);
            }
            this.validateNewCritEntries();
        }
    }

    validateNewHeaderEntry() {
        if ( !this.newHeaderObj || ( this.isEmptyOrNull( this.newHeaderObj.partNumber ) && this.isEmptyOrNull( this.newHeaderObj.operationCode )
            && this.isEmptyOrNull( this.newHeaderObj.partRevision ) &&
            this.isEmptyOrNull( this.newHeaderObj.processCode ) && this.isEmptyOrNull( this.newHeaderObj.stepOrder ) &&
            this.isEmptyOrNull( this.newHeaderObj.stepOrderSub ) ) ) {
            return false;
        }
        return true;
    }

    validateNewCritEntries() {
        this.mergeNewHeaderWithSelectedCritRows();
        let params = {
            "ipCritList":   this.selectedCritCopyFromList,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.validateIpSpecCritList(params).then(data =>{
            if (data.data.message && data.data.message != "IP_CRIT_EXIST") {
                this.warningMessage = data.data.message;
                angular.element("#specCriteriaParentWarningModal").modal("show");
            } else {
                if (data.data.message == "IP_CRIT_EXIST") {
                    this.showError = true;
                } else if (!data.data.message) {
                    this.showError = false;
                }
                this.newSpecCritList = data.data.ipCritList;
                this.newSpecCritGridConfig = this.getNewSpecCritWizListGridConfig();
                setTimeout(() => {
                    angular.element("#fndContResults").trigger('click');
                }, 100);
                this.refreshCopyCritResultGrids();
            }
        });
    }

    mergeNewHeaderWithSelectedCritRows() {
        if (this.selectedCritCopyFromList) {
            for (let i = 0;i < this.selectedCritCopyFromList.length;i++) {
                this.selectedCritCopyFromList[i].partNumber = this.newHeaderObj.partNumber ? this.newHeaderObj.partNumber : this.selectedCritCopyFromList[i].partNumber;
                this.selectedCritCopyFromList[i].operationCode = this.newHeaderObj.operationCode ? this.newHeaderObj.operationCode : this.selectedCritCopyFromList[i].operationCode;
                this.selectedCritCopyFromList[i].partRevision = this.newHeaderObj.partRevision ? this.newHeaderObj.partRevision : this.selectedCritCopyFromList[i].partRevision;
                this.selectedCritCopyFromList[i].stepOrder = this.newHeaderObj.stepOrder ? this.newHeaderObj.stepOrder : this.selectedCritCopyFromList[i].stepOrder;
                this.selectedCritCopyFromList[i].stepOrderSub = this.newHeaderObj.stepOrderSub ? this.newHeaderObj.stepOrderSub : this.selectedCritCopyFromList[i].stepOrderSub;
                this.selectedCritCopyFromList[i].processCode = this.newHeaderObj.processCode ? this.newHeaderObj.processCode : this.selectedCritCopyFromList[i].processCode;
                this.selectedCritCopyFromList[i].critRev = 1;
                this.selectedCritCopyFromList[i].dateApproved = null;
                this.selectedCritCopyFromList[i].dateCompleted = null;
                this.selectedCritCopyFromList[i].critDate = null;
                this.selectedCritCopyFromList[i].approvedBy = null;
                this.selectedCritCopyFromList[i].completedBy = null;
                this.selectedCritCopyFromList[i].whoModified = this.userData.loginId;
            }
        }
    }

    createCritFromWizard() {
        let params = {
            "ipCritList":   this.newSpecCritList,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.createMultipleIpCriteriaFromCopyWiz(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#specCriteriaParentWarningModal").modal("show");
            } else {
                this.isCritCreated = true;
            }
        });
    }

    againFunction() {
        if (!this.isCritCreated) {
            this.warningYesNoMessage = this.vari[0].DO_YOU_WANT_TO_SAVE_THIS_NEW_SET_CRITERIA;
            angular.element("#specCriteriaYesNoParentWarningModal").modal("show");
        } else {
            this.initializeWizardObjs();
        }
    }

    copyCritCancelClick() {
        if (!this.isCritCreated) {
            this.warningYesNoMessage = this.vari[0].ARE_YOU_SURE_YOU_WANT_TO_CLOSE_WITHOUT_SAVING_THE_NEW_CRITERIA;
            angular.element("#specCriteriaYesNoParentWarningModal").modal("show");
        } else {
            angular.element("#copyWizardModal").modal("hide");
        }
    }

    navBackTab(backToTabName) {
        $("#" + backToTabName).hide();
        if (backToTabName == "critQueryResultTab") {
            this.initializeWizardObjs();
        }
    }

    importIpCriteria() {
        if ( inputElem == null ) {
            inputElem = document.createElement( "INPUT" );
            inputElem.setAttribute( "type", "file" );
            inputElem.setAttribute( "ng-model", "file" );
            inputElem.setAttribute( "ng-change", "uploadCriteriaFile()" );
            inputElem.setAttribute( "accept", ".qif, .xml" );

            var self = this;
            inputElem.addEventListener( 'change', function ( evt ) {
                var selectedFiles = evt.target.files;
                var fileRef = selectedFiles[0];
                self.uploadCriteriaFile(fileRef);
                evt.target.value = null;
            }, false );
        }
        inputElem.click();
    }

    uploadCriteriaFile(file) {
        if ( !file ) {
            return;
        }
        var reader = new FileReader();
        reader.onload = (e) => {
            var xmlData = e.target.result;
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "xmlString":    xmlData
            };
            this.dataService.uploadIpCriteria(params).then( data => {
                if ( data.data.message ) {
                    this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                    this.warningMessage = this.warningMessage.replace("%1%", file.name);
                    angular.element( "#specCriteriaParentWarningModal" ).modal( "show" );
                } else {
                    data.data.savedCriteriaRecords = data.data.ipCriteriaList ? data.data.ipCriteriaList : [];
                    data.data.savedCriteriaRecords.forEach(criteria => {
                        this.domain.currentGridResults.push( criteria.critRecord );
                        this.uploadedCritRecord = criteria.critRecord;
                    });
                    this.domain.currentCritRecordIndex = this.domain.currentGridResults.length - 1;
                    this.setRecord(this.uploadedCritRecord, this.Scope);
                }
            });
        };
        reader.readAsText(file);
    }

    getListGridColumns(lang, errorVisible) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'error',
                "caption":   lang.ERROR,
                "visible":   errorVisible ? true : false
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'referenceLocation',
                "caption":   lang.REFERENCE_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'completedBy',
                "caption":   lang.COMPLETED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType":  "datetime",
                "caption":   lang.DATE_APPROVED
            },
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang.CRITERIA_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  "datetime",
                "caption":   lang.DATE_COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'approvedBy',
                "caption":   lang.APPROVED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang.DEFECT_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   lang.PROCESS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'customer',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang.CRITERIA_CODE,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang.CRITERIA_DESC,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'aql',
                "caption":   lang.AQL,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'measurementReq',
                "caption":   lang.MEASUREMENT_REQURED,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'critDate',
                "dataType":  'datetime',
                "caption":   lang.DATE_REVISED,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'minimumDecimalPrecision',
                "caption":   lang.MINIMUM_DECIMAL_PRECISION
            },
            {
                "alignment": 'center',
                "dataField": 'specMin',
                "caption":   lang.MINIMUM
            },
            {
                "alignment": 'center',
                "dataField": 'specMax',
                "caption":   lang.MAXIMUM
            },
            {
                "alignment": 'center',
                "dataField": 'target',
                "caption":   lang.TARGET
            },
            {
                "alignment": 'center',
                "dataField": 'negativeTolerance',
                "caption":   lang.NEGATIVE_TOLERANCE
            },
            {
                "alignment": 'center',
                "dataField": 'positiveTolerance',
                "caption":   lang.POSITIVE_TOLERANCE
            },
            {
                "alignment": 'center',
                "dataField": 'bilateralTolerance',
                "caption":   lang.BILETERAL_TOLERANCE
            },
            {
                "alignment": 'center',
                "dataField": 'firstarticle',
                "caption":   lang.FIRST_ARTICLE
            },
            {
                "alignment": 'center',
                "dataField": 'lotByLot',
                "caption":   lang.STANDARD_LOT
            },
            {
                "alignment": 'center',
                "dataField": 'rework',
                "caption":   lang.REWORK
            },
            {
                "alignment": 'center',
                "dataField": 'engineering',
                "caption":   lang.ENGINEERING
            },
            {
                "alignment": 'center',
                "dataField": 'classification',
                "caption":   lang.CLASSIFICATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'inspectionLevel',
                "caption":   lang.INSPECTION_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'displayOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'critSn',
                "caption":   lang.SEQUENCE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'spcCritSn',
                "caption":   lang.SPC_CRITERIA_SN
            },
            {
                "alignment": 'center',
                "dataField": 'periodType',
                "caption":   lang.SCHEDULE_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'frequencyType',
                "caption":   lang.FREQUENCY_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'frequency',
                "caption":   lang.FREQUENCY
            },
            {
                "alignment": 'center',
                "dataField": 'quantityType',
                "caption":   lang.PEICES_AND_LOTS
            },
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'dateExpires',
                "dataType":  "date",
                "caption":   lang.DATE_EXPIRES
            },
            {
                "alignment": 'center',
                "dataField": 'accountability',
                "caption":   lang.ACCOUNTABILITY_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'critStatus',
                "caption":   lang.CRITERIA_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'numberRowsPerPiece',
                "caption":   lang.NUMBER_OF_ROWS_PER_PIECE
            },
            {
                "alignment": 'center',
                "dataField": 'gdtPrimary',
                "caption":   lang.GDT
            },
            {
                "alignment": 'center',
                "dataField": 'gdtDescription',
                "caption":   lang.GDT_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumbersRequired',
                "caption":   lang.REQUIRE_TOOL_NUMBER_ENTRY
            },
            {
                "alignment": 'center',
                "dataField": 'minimumNumberToolsRequired',
                "caption":   lang.MINIMUM_NUM_OF_TOOL_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'componentPartNumber',
                "caption":   lang.COMPONENT_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'requireRevision',
                "caption":   lang.REVISION_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'isReviewTextRevised',
                "caption":   lang.REVISION_APPR_COMMENT_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'forceCompReplacementCount',
                "caption":   lang.FORCE_COMPONENT_REPLACEMENT_VALUE
            },
            {
                "alignment": 'center',
                "dataField": 'prvntIfPriorCritIncmp',
                "caption":   lang.PREVENT_PROCESSING_PRIOR_CRIT_CODE_INCOMP
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            // {
            //     alignment: 'center',
            //     dataField: 'requireRevision',
            //     caption: lang.CUSTOMER_NC_NUMBER
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'requireRevision',
            //     caption: lang.CUSTOMER_NC_NUMBER
            // },
        ];
        return columns;
    }

    showWarningMessage(msg, decision) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    setReadOnlyFlags() {
        this.domain.deleteDisable = this.domain.accessType != "E" ? true : false;
        this.domain.createNewDisable = this.domain.accessType != "E" ? true : false;
        this.domain.headerDisable = this.domain.accessType != "E" ? true : false;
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
                    "moduleFk":   record.ipCriteriaPk,
                    "moduleRev":  record.critRev,
                    "moduleName": "IPS",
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

    allowPrev() {
        return this.domain.currentGridResults && this.domain.currentGridResults.length && this.domain.currentCritRecordIndex > 0;
    }

    allowNext() {
        return this.domain.currentGridResults && this.domain.currentGridResults.length && this.domain.currentCritRecordIndex < (this.domain.currentGridResults.length - 1);
    }

    prepareCharDimPropertiesForDB() {
        this.domain.charDimPropertiesChanged = false;
        let charDimProperties;
        if (this.isNullOrEmptyString(this.domain.modifiedCritRecord.charDimensionProperties)) {
            charDimProperties = {};
        } else {
            charDimProperties = JSON.parse(this.domain.modifiedCritRecord.charDimensionProperties);
        }
        if (this.domain.modifiedCritRecord.toleranceType == "P") {
            charDimProperties.dimXMax = this.domain.modifiedCritRecord.dimXMax;
            charDimProperties.dimXMin = this.domain.modifiedCritRecord.dimXMin;
            charDimProperties.dimYMax = this.domain.modifiedCritRecord.dimYMax;
            charDimProperties.dimYMin = this.domain.modifiedCritRecord.dimYMin;
        }
        this.domain.modifiedCritRecord.charDimensionProperties = JSON.stringify(charDimProperties);
    }
}

export default SpecificCriteriaController;
