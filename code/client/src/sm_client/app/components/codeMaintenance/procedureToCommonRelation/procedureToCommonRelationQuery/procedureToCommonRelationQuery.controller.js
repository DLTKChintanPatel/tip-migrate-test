// LINT_TAG D6ECCFA3506C25B9A34A2C581701CDAA55E68B08FD612F2AB767CAC2B88BA028
'use strict';
import $log from 'hlog';
import ProcedureToCommonRelationController from '../procedureToCommonRelation.controller';

class ProcedureToCommonRelationQueryController extends ProcedureToCommonRelationController {
    constructor ( procedureToCommonRelationService, dataService, proceduretocommonrelationdomain, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'procedureToCommonRelationQuery', dataService, proceduretocommonrelationdomain, procedureToCommonRelationService, $state, $stateParams, $q, $scope, $location, $timeout );

        this.proceduretocommonrelationdomain = proceduretocommonrelationdomain;
        this.procedureToCommonRelationService = procedureToCommonRelationService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
        if($stateParams && $stateParams.accessType){
            this.proceduretocommonrelationdomain.accessType = $stateParams.accessType
        }
        this.skillLevelMRUValues = this.dataService.getMRUList( "skillLevelMRU" );
        this.defectLocationMRUValues = this.dataService.getMRUList( "defectLocationMRU" );
        this.proceduretocommonrelationdomain.deleteDisable = true;
        if(this.proceduretocommonrelationdomain.accessType != "E"){
            this.proceduretocommonrelationdomain.createNewDisable = true;
        }
        else{
            this.proceduretocommonrelationdomain.createNewDisable = false;
        }
        this.proceduretocommonrelationdomain.saveDataDisable = true;
        this.updateButtons();
        // this.query = {
        //     "critCode":          "",
        //     "skillLevel":        "",
        //     "defectLocation":    "",
        //     "referenceLocation": "",
        //     "critDate":          null,
        //     "whoModified":       "",
        //     "critStatus":        "",
        //     "revisionRequired":  undefined,
        //     "dateApproved":      null,
        //     "approvedBy":        "",
        //     "dateCompleted":     null,
        //     "completedBy":       ""
        // };
        this.critStatusArray = [ "", "N", "W", "A" ];

        let self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info( "comminCrit tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );
    }

    activate () {
        super.activate();
    }

    queryOk () {
        if ( this.proceduretocommonrelationdomain.query.skillLevel ) {
            this.dataService.addMRUEntry( "skillLevelMRU", this.proceduretocommonrelationdomain.query.skillLevel );
        }
        if ( this.proceduretocommonrelationdomain.query.defectLocation ) {
            this.dataService.addMRUEntry( "defectLocationMRU", this.proceduretocommonrelationdomain.query.defectLocation );
        }
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "critCode":          this.proceduretocommonrelationdomain.query.critCode,
            "skillLevel":        this.proceduretocommonrelationdomain.query.skillLevel,
            "defectLocation":    this.proceduretocommonrelationdomain.query.defectLocation,
            "referenceLocation": this.proceduretocommonrelationdomain.query.referenceLocation,
            "critDate":          this.proceduretocommonrelationdomain.query.critDate ? this.dateToFrmtDate( this.proceduretocommonrelationdomain.query.critDate ) : null,
            "whoModified":       this.proceduretocommonrelationdomain.query.whoModified,
            "critStatus":        this.proceduretocommonrelationdomain.query.critStatus,
            "requireRevision":  this.proceduretocommonrelationdomain.query.revisionRequired,
            "approvedBy":        this.proceduretocommonrelationdomain.query.approvedBy,
            "completedBy":       this.proceduretocommonrelationdomain.query.completedBy,
            "dateApproved":      this.proceduretocommonrelationdomain.query.dateApproved ? this.dateToFrmtDate( this.proceduretocommonrelationdomain.query.dateApproved ) : this.proceduretocommonrelationdomain.query.dateApproved,
            "dateCompleted":     this.proceduretocommonrelationdomain.query.dateCompleted ? this.dateToFrmtDate( this.proceduretocommonrelationdomain.query.dateCompleted ) : this.proceduretocommonrelationdomain.query.dateCompleted
        };
        this.procedureToCommonRelationService.queryProcedureToCommonRelation( params ).then( data => {
            if ( data.message ) {
                this.procedureToCommonRelationQueryWarningMessage = this.vari[0][data.message] || data.message;
                angular.element( '#procedureToCommonRelationQueryWarningMess' ).modal( 'show' );
            } else {
                this.proceduretocommonrelationdomain.clear();
                this.proceduretocommonrelationdomain.criteriaGridData = data.commonCriteriaList;
                for ( let row of this.proceduretocommonrelationdomain.criteriaGridData ) {
                    row.isInstTextRevised = 'F';
                    row.isReviewTextRevised = 'F';
                }
                this.proceduretocommonrelationdomain.newQueryExecuted = true;
                this.proceduretocommonrelationdomain.modifiedCritRecord = null;
                this.$state.go( 'app.proceduretocommonrelation.proceduretocommonrelationlist' );
            }
        } );
    }

    queryClear () {
        this.proceduretocommonrelationdomain.query = {
            "critCode":          "",
            "skillLevel":        "",
            "defectLocation":    "",
            "referenceLocation": "",
            "critDate":          null,
            "whoModified":       "",
            "critStatus":        "",
            "revisionRequired":  undefined,
            "dateApproved":      null,
            "approvedBy":        "",
            "dateCompleted":     null,
            "completedBy":       ""
        };
        // this.proceduretocommonrelationdomain.clear();
    }

    clickWarningOk () {
    }
}

export default ProcedureToCommonRelationQueryController;
