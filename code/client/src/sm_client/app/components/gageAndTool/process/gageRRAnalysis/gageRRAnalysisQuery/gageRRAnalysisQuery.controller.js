// LINT_TAG C3939F0B9206D9CE75C84DA85014EEDE2FF26B10CB53303089844234C5700B1B
'use strict';
import $log from 'hlog';
import GageRRAnalysisController from '../gageRRAnalysis.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openCustomerFindForm } from '../../../../common/customerFindForm/customerFindForm.controller';
import { openAssetNumberFindForm } from '../../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openAssetFamilyFindForm } from '../../../../common/assetFamilyFindForm/assetFamilyFindForm.controller';


class GageRRAnalysisQueryController extends GageRRAnalysisController {
    constructor(gageRRAnalysisQueryService, dataService, $state, gagerranalysisdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('gageRRAnalysisQuery', dataService, gagerranalysisdomain, gageRRAnalysisQueryService, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain = gagerranalysisdomain;
        this.gageRRAnalysisQueryService = gageRRAnalysisQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        if($stateParams && $stateParams.accessType){
            this.domain.accessType = $stateParams.accessType
        }
        this.userData = this.dataService.getUser().getUserData();
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("gageRRAnalysisQuery tip:logout");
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
        
        if (!this.$state.previousState.name.includes('gagerranalysis')) {
            this.initializeVariables();
        }

        this.domain.setCurrentGridResults(this.domain.traceElementStatusGridData);

    }

    initializeVariables(){
        this.domain.queryObject.session = "";
        this.domain.queryObject.customer ="";
        this.domain.queryObject.partNumber = "";
        this.domain.queryObject.nominal = "";
        this.domain.queryObject.tolerancePlus = "";
        this.domain.queryObject.toleranceMinus = "";
        this.domain.queryObject.gageNumber = "";
        this.domain.queryObject.dateStartedFrom = null;
        this.domain.queryObject.dateStartedTo = null;
        this.domain.queryObject.perfromedBy = "";
        this.domain.queryObject.toolfamily = "";
    }

    performQuery(){
        let params ={
            businessUnit: this.userData.businessUnit,
            session: this.domain.queryObject.session,
            customer: this.domain.queryObject.customer,
            partNumber: this.domain.queryObject.partNumber,
            nominal: this.domain.queryObject.nominal,
            tolerancePlus: this.domain.queryObject.tolerancePlus,
            toleranceMinus: this.domain.queryObject.toleranceMinus,
            gageNumber: this.domain.queryObject.gageNumber,
            perfromedBy: this.domain.queryObject.perfromedBy,
            toolfamily: this.domain.queryObject.toolfamily,
            dateStartedFrom: this.domain.queryObject.dateStartedFrom ? this.dateToFrmtDate(this.domain.queryObject.dateStartedFrom) : this.domain.queryObject.dateStartedFrom,
            dateStartedTo: this.domain.queryObject.dateStartedTo ? this.dateToFrmtDate(this.domain.queryObject.dateStartedTo) : this.domain.queryObject.dateStartedTo,
        }
        this.gageRRAnalysisQueryService.getGageRRAnalysisQueryResult(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message;
                angular.element("#warningMessGageRRAnalysisQueryModal").modal("show")
            }
            else{
                this.domain.clear();
                this.domain.gageRRAnalysisGridData = data.gageRRAnalysisList || [];
                this.$state.go( 'app.traceelementstatus.traceelementstatuslist' );
            }
        })
    }

    clearScreen(){
        this.initializeVariables();
    }

    openPartNumberFindFormModal(){
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(selectedRows){
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if(selectedRows && selectedRows.length > 0){
            this.domain.queryObject.partNumber = selectedRows[0].partNumber;
        }
    }

    openCustomerFindFormModal(){
        angular.element("#customerQuery").modal("show")
        openCustomerFindForm(this, null);
    }

    customerFindFormGridClickOK(selectedListRows){
        angular.element("#customerQuery").modal("hide")
        if(selectedListRows && selectedListRows.length > 0){
            this.domain.queryObject.customer = selectedListRows[0].customer;
        }
    }

    openAssetNumberFindFormModal(){
        angular.element("#assetNumberQuery").modal("show");
        openAssetNumberFindForm(this, false, null, null);
    }

    assetNumberFindFormGridClickOK(selectedRows){
        angular.element('#assetNumberQuery').modal("hide")
        if(selectedRows && selectedRows.length > 0){
            this.domain.queryObject.gageNumber = selectedRows[0].toolNum;
        }
    }

    openAssetFamilyFindFormModal(){
        angular.element("#assetFamilyQuery").modal("show");
        openAssetFamilyFindForm(this, false);
    }

    assetFamilyFindFormGridClickOK(selectedRows){
        angular.element('#assetFamilyQuery').modal("hide")
        if(selectedRows && selectedRows.length > 0){
            this.domain.queryObject.toolFamily = selectedRows[0].toolFamily;
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.dataChanged && !super.getGoingToState().includes("gagerranalysis") ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#warningMessGageRRAnalysisQueryModal' ).modal( 'show' );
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
  
}

export default GageRRAnalysisQueryController;
