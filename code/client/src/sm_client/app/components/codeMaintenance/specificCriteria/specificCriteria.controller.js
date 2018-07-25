'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
import { openProcessCodeFindForm } from '../../common/processCodeFindForm/processCodeFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openCustomerFindForm } from '../../common/customerFindForm/customerFindForm.controller';
// import GridController from '../grid/grid.controller';
// import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';
// import { openReassignModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';

class SpecificCriteriaController extends ComponentController {
    constructor ( name, dataService, specificcriteriadomain, specificcriteriaservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = specificcriteriadomain;
        this.Scope = $scope.vm;
        this.critCodeScope = $scope;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.specificCriteriaService = specificcriteriaservice;
        this.vari = this.dataService.returnLanguage();
        // this.specificcriteriadomain = specificcriteriadomain

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.getIpSetup();

    }

    getIpSetup(){
        if(!this.domain.ipSetup){
            this.dataService.getIpSetup({}).then(data => {
                if ( data.data.message ) {
                    this.warningMessage = data.data.message
                    angular.element("#specCriteriaParentWarningModal").modal("show");
                } else {
                    this.domain.ipSetup = data.data.ipSetup;
                }
            });
        }
    }

    setRecord(record, scope){
        this.domain.modifiedCritRecord = null;
        this.domain.selectedListRow = record;
        this.domain.recordCreationInProcess = false;
        this.updateHeaderInfo(record);
        this.critCodeScope.$broadcast('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED');
    }

    checkIfUnsavedDataAvailable(){
        this.critCodeScope.$broadcast('UPDATE_DOMAIN_OBJ');
        if(this.domain.modifiedCritRecord &&  Object.keys(this.domain.modifiedCritRecord).length > 0){
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element("#specCriteriaParentWarningModal").modal("show");
            return true;
        }
        return false;
    }

    // Navigation
    prevRecord() {
        $log.info( 'prevRecord');
        if(!this.checkIfUnsavedDataAvailable()){
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentCritRecordIndex > 0) {
                this.domain.currentCritRecordIndex--;
                this.setRecord(this.domain.currentGridResults[this.domain.currentCritRecordIndex], this.Scope);
            }
        }
    }

    nextRecord() {
        $log.info( 'nextRecord');
        if(!this.checkIfUnsavedDataAvailable()){
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentCritRecordIndex < this.domain.currentGridResults.length - 1) {
                this.domain.currentCritRecordIndex++;
                this.setRecord(this.domain.currentGridResults[this.domain.currentCritRecordIndex], this.Scope);
            }
        }

    }

    firstRecord() {
        $log.info( 'firstRecord');
        if(!this.checkIfUnsavedDataAvailable()){
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
                this.domain.currentCritRecordIndex = 0;
                this.setRecord(this.domain.currentGridResults[this.domain.currentCritRecordIndex], this.Scope);
            }
        }

    }

    lastRecord() {
        $log.info( 'lastRecord');
        if(!this.checkIfUnsavedDataAvailable()){
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
                this.domain.currentCritRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord(this.domain.currentGridResults[this.domain.currentCritRecordIndex], this.Scope);
            };
        }
    }

    openOperationFind () {
        let findFormParams = {};
        findFormParams.appliesTo = [];
        findFormParams.appliesTo.push( "APPLIES_TO_IP" );
        openOperationFindForm( this, findFormParams );
        angular.element( '#operationQuery' ).modal( 'show' );
    }

    selectOperationFind ( rowData ) {
        angular.element( '#operationQuery' ).modal( 'hide' );
        this.domain.headerData.operationCode = rowData.operationCode;
    }

    openProcessCodeFindForm () {
        angular.element( '#processCodeQuery' ).modal( 'show' );
        openProcessCodeFindForm( this );
    }

    processCodeFindFormGridClickOK ( selectedRow ) {
        angular.element( '#processCodeQuery' ).modal( 'hide' );
        this.domain.headerData.processCode = selectedRow[0].processCode;
    }

    openPartFind () {
        openPartNumberFindForm( this, true );
        angular.element( '#partNumberQuery' ).modal( 'show' );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        this.domain.headerData.partNumber = rowData[0].partNumber;
    }

    openCustomerFindForm () {
        angular.element( '#customerQuery' ).modal( 'show' );
        openCustomerFindForm( this );
    }

    customerFindFormGridClickOK ( selectedRow ) {
        angular.element( '#customerQuery' ).modal( 'hide' );
        this.domain.headerData.customer = selectedRow[0].customer;
    }

    saveRecord(){
        this.critCodeScope.$broadcast('UPDATE_DOMAIN_OBJ');
        if(this.domain.modifiedCritRecord){
            this.domain.modifiedCritRecord.instText = this.removeHeadAndBodyTagsFromHTML(this.domain.modifiedCritRecord.instText)
            this.domain.modifiedCritRecord.reviewText = this.removeHeadAndBodyTagsFromHTML(this.domain.modifiedCritRecord.reviewText)
            if(this.domain.recordCreationInProcess){
                this.mergeHeaderInfoToDataToBeSaved(this.domain.headerData, this.domain.modifiedCritRecord);
                if(!this.domain.modifiedCritRecord.critCode || this.domain.modifiedCritRecord.critCode.trim() == ''){
                    this.warningMessage =this.vari[0].ENTER_CRIT_CODE_BEFORE_CONTINUING
                    angular.element("#specCriteriaParentWarningModal").modal("show")
                    return;
                }
                else if(this.checkIfHeaderValuesEmpty()){
                    this.warningMessage =this.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION
                    angular.element("#specCriteriaYesNoParentWarningModal").modal("show")
                    return;
                }
            }

            this.saveDataToDb();
            
        }
    }

    cencelEdit(){
        this.domain.modifiedCritRecord = null;
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
        this.domain.recordCreationInProcess = false;
        this.critCodeScope.$broadcast('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED');
    }

    createNewCrit(){
        this.critCodeScope.$broadcast('CREATE_NEW_CRIT');
    }

    removeHeadAndBodyTagsFromHTML(memoText) {
        let htmlText = memoText;
        $log.info('Original text :' +htmlText);
        let wrapped = $("<div>" + htmlText + "</div>");
        wrapped.find("meta").remove();
        wrapped.find("title").remove();
        memoText = wrapped.html();
        $log.info('Modified text with Head and Body removed :' + memoText );
        return  memoText ;
    }

    updateHeaderInfo(critRecord){
        this.domain.headerData.operationCode = critRecord ? critRecord.operationCode : "";
        this.domain.headerData.partNumber = critRecord? critRecord.partNumber:"";
        this.domain.headerData.processCode = critRecord? critRecord.processCode:"";
        this.domain.headerData.stepOrder = critRecord? critRecord.stepOrder:"";
        this.domain.headerData.stepOrderSub = critRecord? critRecord.stepOrderSub:"";
        this.domain.headerData.customerNumber = critRecord? critRecord.customerNumber:"";
        this.domain.headerData.critStatus = critRecord? critRecord.critStatus:"";
        this.domain.headerData.partRevision = critRecord? critRecord.partRevision:"";
    }

    mergeHeaderInfoToDataToBeSaved(objToBeMerged, objToBeMergedWith){
        Object.keys(objToBeMerged).forEach(function(key) { objToBeMergedWith[key] = objToBeMerged[key]; });
        return objToBeMergedWith;
    }

    deleteRecord(){
        if(this.domain.selectedListRow && this.domain.selectedListRow.critSn > 0){
            let params = {
                critSn : this.domain.selectedListRow.critSn,
                businessUnit: this.domain.selectedListRow.businessUnit
            }
            this.dataService.deleteIpCriteria(params).then(data =>{
                if(data.data.message){
                    this.warningMessage = data.data.message
                    angular.element("#specCriteriaParentWarningModal").modal("show")
                }
                else{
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
                    this.domain.selectedListRow  = null
                    this.domain.modifiedCritRecord = null
                    this.updateHeaderInfo();
                    this.$state.go("app.specificcriteria.specificcriterialist");
                }
            })
        }
    }

    saveDataToDb(){
        let params ={
            critRecord: this.domain.modifiedCritRecord,
            businessUnit: this.userData.businessUnit,
            isCreating: (this.domain.modifiedCritRecord.ipCriteriaPk != 0 && this.domain.modifiedCritRecord.ipCriteriaPk >0)? false: true,
            isUpdating: this.domain.modifiedCritRecord.ipCriteriaPk >0 ? true: false
        }
        this.dataService.saveIpCriteriaRecord(params).then(data =>{
            if(data.data.message){
                if(data.data.message == "IP_CRIT_EXIST"){
                    this.warningMessage = this.vari[0][data.data.message];
                    angular.element("#specCriteriaParentWarningModal").modal("show")
                }
                else if(data.data.message == "IP_CRIT_NOT_FOUND"){
                    this.warningMessage = this.vari[0][data.data.message];
                    angular.element("#specCriteriaParentWarningModal").modal("show")
                }
                else{
                    this.warningMessage = data.data.message
                    angular.element("#specCriteriaParentWarningModal").modal("show")
                }
            }
            else{
                // this.domain.modifiedCritRecord = null;
                if(params.isUpdating){
                    this.domain.currentGridResults[this.domain.currentCritRecordIndex] = data.data.critRecord
                }
                else{
                    this.domain.currentGridResults.push(data.data.critRecord)
                    this.domain.currentCritRecordIndex = this.domain.currentGridResults.length - 1
                }
                this.setRecord(data.data.critRecord, this.Scope);
            }
        })
    }

    preventWarningMessageClickOk(){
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

    softWarningMessageClickYes(){
        switch ( this.warningYesNoMessage ) {
            case this.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION:
                this.saveDataToDb();
                break;
            default:
                break;
        }
    }

    softWarningMessageClickNo(){
        switch ( this.warningMessage ) {
            case this.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION:
                break;
            default:
                break;
        }
    }

    checkIfHeaderValuesEmpty(){
        if(!this.domain.headerData || (this.isEmptyOrNull(this.domain.headerData.partNumber) && this.isEmptyOrNull(this.domain.headerData.operationCode)
            && this.isEmptyOrNull(this.domain.headerData.customerNumber) && this.isEmptyOrNull(this.domain.headerData.partRevision) &&
            this.isEmptyOrNull(this.domain.headerData.processCode) && this.isEmptyOrNull(this.domain.headerData.stepOrder) &&
            this.isEmptyOrNull(this.domain.headerData.stepOrderSub))){
            return true
        }
        return false
    }

    isEmptyOrNull(fieldValue){
        if(!fieldValue || fieldValue.trim() == "" ){
            return true
        }
    }

}

export default SpecificCriteriaController;
