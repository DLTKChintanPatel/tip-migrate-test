// LINT_TAG 8B021DCD26181941A6E86F90F7CB4092137AAD3E5241E3D45561DC18465E718F
'use strict';
import $log from 'hlog';
import RiMasterRelationController from '../riMasterRelation.controller';
// import GridController from '../../../grid/grid.controller';
// import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
// import { openProcessCodeFindForm } from '../../../common/processCodeFindForm/processCodeFindForm.controller';
// import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
// import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';
// import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class RiMasterRelationQueryController extends RiMasterRelationController {
    constructor(riMasterRelationQueryService, dataService, $state, rimasterrelationdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('riMasterRelationQuery', dataService, rimasterrelationdomain,riMasterRelationQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain = rimasterrelationdomain;
        this.riMasterRelationQueryService = riMasterRelationQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        if($stateParams && $stateParams.accessType){
            this.domain.accessType = $stateParams.accessType
        }
        this.userData = this.dataService.getUser().getUserData();
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("riMasterRelationQuery tip:logout");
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
        this.domain.setCurrentGridResults(this.domain.currentGridResults);

    }

    initializeVariables(){
        // this.operationMethodList ={
        //     "": this.vari[0].BLANK,
        //     "I": this.vari[0].IN_PROCESS_INSPECTION,
        //     "S": this.vari[0].SIMPLE_TEST_INSPECTION,
        //     "N": this.vari[0].NORMAL_MANUFACTURING,
        // };
        this.directionArray =['','T','R'];
        this.sourceArray =['','I','N','R','U'];
        // this.activeDeactive = true;

        this.domain.queryObject.partNumber = "";
        this.domain.queryObject.partRev ="";
        this.domain.queryObject.supplier = "";
        this.domain.queryObject.siteCode = "";
        this.domain.queryObject.manufacturer = "";
        this.domain.queryObject.defectLocation="";
        this.domain.queryObject.partFamily = "";
        this.domain.queryObject.dateOfFirstReceipt = null;
        this.domain.queryObject.partCriticalityCode = "";
        this.domain.queryObject.recordUsedInFirstRcptChk = null;

        this.domain.queryObject.lotsSkipped = null;
        this.domain.queryObject.qualificationLots = null;
        this.domain.queryObject.skipLots = null;
        this.domain.queryObject.qualifyingLotsReq = null;
        this.domain.queryObject.overrideNumberOfDays = null;
        this.domain.queryObject.reasonChangedSkipLot = "";
        this.domain.queryObject.dateLastInspected = null;
        this.domain.queryObject.dateLastSkipped = null;
        this.domain.queryObject.recordUsedInSkipLotChk = null;

        this.domain.queryObject.currentLevel = "";
        this.domain.queryObject.previousLevel = "";
        this.domain.queryObject.changeDirection = "";
        this.domain.queryObject.revisedBy = "";
        this.domain.queryObject.changeSource = "";
        this.domain.queryObject.reasonChanged = "";
        this.domain.queryObject.currentLevelRevision = "";
        this.domain.queryObject.dateRevised = null;
        this.domain.queryObject.disContSampl = null;
        this.domain.queryObject.recordUsedInSampling = null;

        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.domain.saveDataDisable = true;
    }

    performQuery(){
        let params ={
            partNumber: this.domain.queryObject.partNumber,
            partRevision: this.domain.queryObject.partRevision,
            supplier: this.domain.queryObject.supplier,
            siteCode: this.domain.queryObject.siteCode,
            manufacturer : this.domain.queryObject.manufacturer,
            partFamily: this.domain.queryObject.partFamily,
            dateOfFirstReceipt: this.domain.queryObject.dateOfFirstReceipt ? this.dateToFrmtDate(this.domain.queryObject.dateOfFirstReceipt) : this.domain.queryObject.dateOfFirstReceipt,
            partCriticalityCode : this.domain.queryObject.partCriticalityCode,
            lotsSkipped: this.domain.queryObject.lotsSkipped,
            qualificationLots : this.domain.queryObject.qualificationLots,
            skipLots: this.domain.queryObject.skipLots,
            qualifyingLotsRequested: this.domain.queryObject.qualifyingLotsRequested,
            overrideNumberOfDays: this.domain.queryObject.overrideNumberOfDays ,
            reasonChangedSkipLot: this.domain.queryObject.reasonChangedSkipLot,
            dateLastInspected: this.domain.queryObject.dateLastInspected ? this.dateToFrmtDate(this.domain.queryObject.dateLastInspected) : this.domain.queryObject.dateLastInspected,
            dateLastSkipped: this.domain.queryObject.dateLastSkipped ? this.dateToFrmtDate(this.domain.queryObject.dateLastSkipped) : this.domain.queryObject.dateLastSkipped,
            currentLevel: this.domain.queryObject.currentLevel,
            previousLevel: this.domain.queryObject.previousLevel,
            changeDirection : this.domain.queryObject.changeDirection,
            revisedBy: this.domain.queryObject.revisedBy,
            changeSource: this.domain.queryObject.changeSource,
            reasonChangedSampling: this.domain.queryObject.reasonChangedSampling,
            currentLevelRevision : this.domain.queryObject.currentLevelRevision,
            dateRevised : this.domain.queryObject.dateRevised,
            disContSampl : this.domain.queryObject.disContSampl? (this.domain.queryObject.disContSampl == true ? "T" : "F") : null,
            recordUsedInSampling :  this.domain.queryObject.recordUsedInSampling? (this.domain.queryObject.recordUsedInSampling == true ? "T" : "F") : null,
            recordUsedInFirstRcptChk :  this.domain.queryObject.recordUsedInFirstRcptChk? (this.domain.queryObject.recordUsedInFirstRcptChk == true ? "T" : "F") : null,
            recordUsedInSkipLotChk :  this.domain.queryObject.recordUsedInSkipLotChk? (this.domain.queryObject.recordUsedInSkipLotChk == true ? "T" : "F") : null,
        }
        this.riMasterRelationQueryService.getRiMasterRelationList(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message;
                angular.element("#specCriteriaQueryWarningModal").modal("show")
            }
            else{
                this.domain.clear();
                this.domain.currentGridResults = data.riMasterRelationList;
                this.domain.newQueryExecuted = true
                this.domain.modifiedCritRecord = null;
                // this.domain.clear();
                // this.$state.go( 'app.rimasterrelation.rimasterrelationlist' );
            }
        })
    }

    clear(){
        this.initializeVariables();
    }

    // openProcessCodeFindForm () {
    //     angular.element( '#processCodeQuery' ).modal( 'show' );
    //     openProcessCodeFindForm( this );
    // }

    // processCodeFindFormGridClickOK ( selectedRow ) {
    //     angular.element( '#processCodeQuery' ).modal( 'hide' );
    //     this.domain.queryObject.processCode = selectedRow[0].processCode;
    // }

    // openPartFind () {
    //     openPartNumberFindForm( this, true );
    // }

    // partNumberFindFormGridClickOK ( rowData ) {
    //     angular.element( '#partNumberQuery' ).modal( 'hide' );
    //     this.domain.queryObject.partNumber = rowData[0].partNumber;
    // }

    // openCustomerFindForm () {
    //     angular.element( '#customerQuery' ).modal( 'show' );
    //     openCustomerFindForm( this );
    // }

    // customerFindFormGridClickOK ( selectedRow ) {
    //     angular.element( '#customerQuery' ).modal( 'hide' );
    //     this.domain.queryObject.customer = selectedRow[0].customer;
    // }
    
  
}

export default RiMasterRelationQueryController;
