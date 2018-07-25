'use strict';
import $log from 'hlog';
import SpecificCriteriaController from '../specificCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { openProcessCodeFindForm } from '../../../common/processCodeFindForm/processCodeFindForm.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class SpecificCriteriaQueryController extends SpecificCriteriaController {
    constructor(specificCriteriaQueryService, dataService, $state, specificcriteriadomain, $stateParams, $q, $scope, $location, $timeout) {
        super('specificCriteriaQuery', dataService, specificcriteriadomain,specificCriteriaQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.specificcriteriadomain = specificcriteriadomain;
        this.specificCriteriaQueryService = specificCriteriaQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("specificCriteriaQuery tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on('LANGUAGE_READY', function (event, arg) {
            this.vari = this.dataService.returnLanguage();
        }, this);

        this.initializeVariables();

    }

    initializeVariables(){
        // this.operationMethodList ={
        //     "": this.vari[0].BLANK,
        //     "I": this.vari[0].IN_PROCESS_INSPECTION,
        //     "S": this.vari[0].SIMPLE_TEST_INSPECTION,
        //     "N": this.vari[0].NORMAL_MANUFACTURING,
        // };
        this.critStatusArray =['','A','W','N'];
        this.activeDeactive = true;
        this.revisionRequired = undefined;

        this.critCode ="";
        this.operationCode = "";
        this.subStepOrder = undefined;
        this.partNumber = "";
        this.defectLocation="";
        this.customer = "";
        this.revisedBy = "";
        this.skillLevel = "";
        this.stepOrder = undefined;
        this.processCode = "";
        this.partRevision = "";
        this.refrenceLocation = "";
        this.approvedBy ="";
        this.completedBy = "";
        this.critStatus = '';

        // this.dateRevised = undefined;
        // this.dateApproved = undefined;
        // this.dateCompleted = undefined;

        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.domain.saveDataDisable = true;
    }

    performQuery(){
        let params ={
            critCode: this.critCode,
            operationCode: this.operationCode,
            subStepOrder: this.subStepOrder,
            partNumber: this.partNumber,
            defectLocation: this.defectLocation,
            customer: this.customer,
            revisedBy: this.revisedBy,
            skillLevel : this.skillLevel,
            stepOrder: this.stepOrder,
            processCode: this.processCode,
            partRevision: this.partRevision,
            refrenceLocation: this.refrenceLocation,
            revisionRequired: (this.revisionRequired == true || this.revisionRequired == false) ? ((this.revisionRequired == true) ? "T" : "F") : undefined,
            criteriaStatus: this.criteriaStatus,
            approvedBy: this.approvedBy,
            completedBy: this.completedBy,
            activeDeactive: this.activeDeactive? "A":"I",
            businessUnit: this.userData.businessUnit,
            critStatus: this.critStatus,
            dateRevised: this.dateRevised? this.dateToFrmtDate(this.dateRevised) : this.dateRevised,
            dateApproved: this.dateApproved? this.dateToFrmtDate(this.dateApproved) : this.dateApproved,
            dateCompleted: this.dateCompleted? this.dateToFrmtDate(this.dateCompleted) : this.dateCompleted
        }
        this.specificCriteriaQueryService.getSpecificCriteriaList(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message;
                angular.element("#specCriteriaQueryWarningModal").modal("show")
            }
            else{
                this.specificcriteriadomain.clear();
                this.specificcriteriadomain.criteriaGridData = data.ipCriteriaList;
                this.specificcriteriadomain.newQueryExecuted = true
                this.specificcriteriadomain.modifiedCritRecord = null;
                // this.specificcriteriadomain.clear();
                this.$state.go( 'app.specificcriteria.specificcriterialist' );
            }
        })
    }

    clear(){
        this.initializeVariables();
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
        this.operationCode = rowData.operationCode;
    }

    openProcessCodeFindForm () {
        angular.element( '#processCodeQuery' ).modal( 'show' );
        openProcessCodeFindForm( this );
    }

    processCodeFindFormGridClickOK ( selectedRow ) {
        angular.element( '#processCodeQuery' ).modal( 'hide' );
        this.processCode = selectedRow[0].processCode;
    }

    openPartFind () {
        openPartNumberFindForm( this, true );
        angular.element( '#partNumberQuery' ).modal( 'show' );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        this.partNumber = rowData[0].partNumber;
    }

    openCustomerFindForm () {
        angular.element( '#customerQuery' ).modal( 'show' );
        openCustomerFindForm( this );
    }

    customerFindFormGridClickOK ( selectedRow ) {
        angular.element( '#customerQuery' ).modal( 'hide' );
        this.customer = selectedRow[0].customer;
    }
    
  
}

export default SpecificCriteriaQueryController;
