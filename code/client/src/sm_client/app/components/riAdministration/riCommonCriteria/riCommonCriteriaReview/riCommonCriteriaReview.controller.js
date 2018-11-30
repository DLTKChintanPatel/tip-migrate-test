// LINT_TAG F7E63C55CFB87DEEC82D190E0D5DB30695328E99DFE61A2C799627D0C586A2EE
'use strict';
import $log from 'hlog';
import RiCommonCriteriaController from '../riCommonCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class RiCommonCriteriaReviewController extends RiCommonCriteriaController {
    constructor(riCommonCriteriaReviewService, dataService, $state, ricommoncriteriadomain, $stateParams, $q, $scope, $location, $timeout) {
        super('riCommonCriteriaReview', dataService, specificcriteriadomain,riCommonCriteriaReviewService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        // this.domain.clear();
        this.riCommonCriteriaReviewService = riCommonCriteriaReviewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = ricommoncriteriadomain;
        this.$state = $state;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("riCommonCriteriaReview tip:logout");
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

        // $scope.$on('UPDATE_DOMAIN_OBJ', function(event,arg){
        //     self.updateDomainCritObjectOnTabChange();
        // });

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );
    

        $scope.$on('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event,arg){
            self.isDataModified = false
            self.loadDataOnScreen();
        });

        this.isDataModified = false
        // this.readyForApprDisable = false;
        // this.markAsApprDisable = false;
        this.loadDataOnScreen();
    }

    loadDataOnScreen(){
        let self = this;
        this.dataLoading = true;
        if(this.domain.selectedListRow && this.domain.selectedListRow.riCommCritPk && this.domain.selectedListRow.riCommCritPk > 0){
            this.dateApproved = this.dataService.dateToFrmtDateDetailed(this.domain.selectedListRow.dateApproved);
        }
        this.manageScreenAccess();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
    }

    manageScreenAccess(){
        this.isScreenReadOnly = false;
        this.domain.createNewDisable = true
        this.domain.saveDataDisable = this.domain.modifiedCritRecord? false: true;
        if(this.domain.accessType != "E" || this.domain.riSetup.reqCritApproval == "F" || !this.domain.selectedListRow|| ( this.domain.selectedListRow && this.domain.selectedListRow.businessUnit != this.userData.businessUnit)){
            this.isScreenReadOnly = true;
            this.domain.deleteDisable = true;
            if(this.domain.accessType != "E"){
                this.domain.createNewDisable = true
            }
        }
    }

    dataChanged(){
        if(!this.dataLoading && !this.isScreenReadOnly){
            this.isDataModified = true;
            this.dataChangedParentClass();
        }
    }

    // updateDomainCritObjectOnTabChange(){
    //     if(this.critRecord){
    //         if(this.isDataModified && !this.isScreenReadOnly){
    //             // this.assignBooleanFieldToStringProperty();
    //             this.domain.modifiedCritRecord = this.critRecord;
    //         }
    //         else{
    //             this.domain.modifiedCritRecord = this.domain.modifiedCritRecord? this.domain.modifiedCritRecord: null
    //         }
    //     }
    // }

    // readyForApproval(){
    //     if(!this.isLoginIdSameAsRevisedBy() && !this.isLoginIdApprGrpInRiSetupApprGrp()){
    //         this.critRecord.completedBy = this.userData.loginId
    //         this.critRecord.isCompletedByModified = "T"
    //         this.isDataModified = true;
    //         this.saveRecord();
    //     }
    // }

    markAsApproved(){
        if(!this.isLoginIdSameAsRevisedBy() && !this.isLoginIdApprGrpInRiSetupApprGrp()){
            this.domain.selectedListRow.approvedBy = this.userData.loginId
            this.domain.selectedListRow.isApprovedByModified = "T"
            this.isDataModified = true;
            this.saveRecord();
        }
    }

    isLoginIdSameAsRevisedBy(){
        if(this.domain.riSetup.reqApprovalDiff == "T" && this.domain.selectedListRow.whoModified == this.userData.loginId){
            this.warningMessage = this.vari[0].CRITERIA_CANNOT_BE_REVISED_AND_APPROVED_BY_THE_SAME_PERSON;
            angular.element( '#riCommonCriteriaReviewWarningModal' ).modal( 'show' );
            return true;
        }
        return false;
    }

    isLoginIdApprGrpInRiSetupApprGrp(){
        if(this.domain.riSetup.approvalGroup && (this.userData.approvalGroups.RI.indexOf(this.domain.riSetup.approvalGroup) == -1)){
            this.warningMessage = this.vari[0].YOU_DO_NOT_BELONG_TO_THE_APPROVAL_GROUP_AS_REQUIRED_IN_THE_SETUP_PARAMETERS;
            this.warningMessage = this.warningMessage.replace( "%1%", this.domain.riSetup.approvalGroup );
            angular.element( '#riCommonCriteriaReviewWarningModal' ).modal( 'show' );
            return true
        }
        return false;
    }

    // cleanup ( eventType, event ) {
    //     $log.info( "cleanup eventType =" + eventType );
    //     var doLogout = true;
    //     switch ( eventType ) {
    //         case "stateChange":
    //             super.cleanup();
    //             $log.info( "goingtostate=", super.getGoingToState() );
    //             if (  this.checkGoingToStateToSaveModifiedData() && (this.isDataModified || this.domain.modifiedCritRecord )) {
    //                 event.preventDefault();
    //                 this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
    //                 angular.element( '#riCommonCriteriaReviewWarningModal' ).modal( 'show' );
    //             }
    //             else{
    //                 this.updateDomainCritObjectOnTabChange();
    //             }
    //             doLogout = false;

    //             break;
    //         case "tip:download":
    //             doLogout = false;
    //             break;
    //         case "unloadHandler":
    //         case "tip:logout":
    //             $log.info( "unloadHandler" );
    //             doLogout = false;
    //             break;
    //     }
    //     return doLogout;
    // }
    
  
}

export default RiCommonCriteriaReviewController;
