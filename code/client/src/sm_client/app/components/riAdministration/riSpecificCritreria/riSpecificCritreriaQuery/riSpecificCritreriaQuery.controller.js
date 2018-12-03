// LINT_TAG AAF9E046AC6B47A62172797662A80D003848A3223DC957AACCFB70C8F4DFD6C4
'use strict';
import $log from 'hlog';
import SpecificCriteriaController from '../specificCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { openProcessCodeFindForm } from '../../../common/processCodeFindForm/processCodeFindForm.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class RiSpecificCriteriaQueryController extends SpecificCriteriaController {
    constructor(riSpecificCriteriaQueryService, dataService, $state, specificcriteriadomain, $stateParams, $q, $scope, $location, $timeout) {
        super('riSpecificCriteriaQuery', dataService, specificcriteriadomain,riSpecificCriteriaQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain = specificcriteriadomain;
        this.riSpecificCriteriaQueryService = riSpecificCriteriaQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        if($stateParams && $stateParams.accessType){
            this.domain.accessType = $stateParams.accessType
        }
        this.userData = this.dataService.getUser().getUserData();
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("riSpecificCriteriaQuery tip:logout");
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
        this.domain.setCurrentGridResults(this.domain.criteriaGridData);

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
        this.domain.queryObject.revisionRequired = undefined;

        this.domain.queryObject.critCode ="";
        this.domain.queryObject.operationCode = "";
        this.domain.queryObject.stepOrderSub = undefined;
        this.domain.queryObject.partNumber = "";
        this.domain.queryObject.defectLocation="";
        this.domain.queryObject.customer = "";
        this.domain.queryObject.revisedBy = "";
        this.domain.queryObject.skillLevel = "";
        this.domain.queryObject.stepOrder = undefined;
        this.domain.queryObject.processCode = "";
        this.domain.queryObject.partRevision = "";
        this.domain.queryObject.refrenceLocation = "";
        this.domain.queryObject.approvedBy ="";
        this.domain.queryObject.completedBy = "";
        this.domain.queryObject.critStatus = '';
        this.domain.queryObject.dateRevised = null;
        this.domain.queryObject.dateApproved = null;
        this.domain.queryObject.dateCompleted = null;

        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.domain.saveDataDisable = true;
    }

    performQuery(){
        let params ={
            critCode: this.domain.queryObject.critCode,
            operationCode: this.domain.queryObject.operationCode,
            stepOrderSub: this.domain.queryObject.stepOrderSub,
            partNumber: this.domain.queryObject.partNumber,
            defectLocation: this.domain.queryObject.defectLocation,
            customer: this.domain.queryObject.customer,
            revisedBy: this.domain.queryObject.revisedBy,
            skillLevel : this.domain.queryObject.skillLevel,
            stepOrder: this.domain.queryObject.stepOrder,
            processCode: this.domain.queryObject.processCode,
            partRevision: this.domain.queryObject.partRevision,
            refrenceLocation: this.domain.queryObject.refrenceLocation,
            revisionRequired: (this.domain.queryObject.revisionRequired == true || this.domain.queryObject.revisionRequired == false) ? ((this.domain.queryObject.revisionRequired == true) ? "T" : "F") : undefined,
            criteriaStatus: this.domain.queryObject.criteriaStatus,
            approvedBy: this.domain.queryObject.approvedBy,
            completedBy: this.domain.queryObject.completedBy,
            activeDeactive: this.domain.queryObject.activeDeactive? "A":"I",
            businessUnit: this.userData.businessUnit,
            critStatus: this.domain.queryObject.critStatus,
            dateRevised: this.domain.queryObject.dateRevised? this.dateToFrmtDate(this.domain.queryObject.dateRevised) : this.domain.queryObject.dateRevised,
            dateApproved: this.domain.queryObject.dateApproved? this.dateToFrmtDate(this.domain.queryObject.dateApproved) : this.domain.queryObject.dateApproved,
            dateCompleted: this.domain.queryObject.dateCompleted? this.dateToFrmtDate(this.domain.queryObject.dateCompleted) : this.domain.queryObject.dateCompleted
        }
        this.riSpecificCriteriaQueryService.getSpecificCriteriaList(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message;
                angular.element("#specCriteriaQueryWarningModal").modal("show")
            }
            else{
                this.domain.clear();
                this.domain.criteriaGridData = data.ipCriteriaList;
                this.domain.newQueryExecuted = true
                this.domain.modifiedCritRecord = null;
                // this.domain.clear();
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
        this.domain.queryObject.operationCode = rowData[0].operationCode;
    }

    openProcessCodeFindForm () {
        angular.element( '#processCodeQuery' ).modal( 'show' );
        openProcessCodeFindForm( this );
    }

    processCodeFindFormGridClickOK ( selectedRow ) {
        angular.element( '#processCodeQuery' ).modal( 'hide' );
        this.domain.queryObject.processCode = selectedRow[0].processCode;
    }

    openPartFind () {
        openPartNumberFindForm( this, true );
        angular.element( '#partNumberQuery' ).modal( 'show' );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        this.domain.queryObject.partNumber = rowData[0].partNumber;
    }

    openCustomerFindForm () {
        angular.element( '#customerQuery' ).modal( 'show' );
        openCustomerFindForm( this );
    }

    customerFindFormGridClickOK ( selectedRow ) {
        angular.element( '#customerQuery' ).modal( 'hide' );
        this.domain.queryObject.customer = selectedRow[0].customer;
    }
    
  
}

export default RiSpecificCriteriaQueryController;
