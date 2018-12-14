// LINT_TAG D6ECCFA3506C25B9A34A2C581701CDAA55E68B08FD612F2AB767CAC2B88BA028
'use strict';
import $log from 'hlog';
import ProgramToNotificationRelationController from '../programToNotificationRelation.controller';

class ProgramToNotificationRelationQueryController extends ProgramToNotificationRelationController {
    constructor ( programToNotificationRelationService, dataService, programtonotificationrelationdomain, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'programToNotificationRelationQuery', dataService, programtonotificationrelationdomain, programToNotificationRelationService, $state, $stateParams, $q, $scope, $location, $timeout );

        this.programtonotificationrelationdomain = programtonotificationrelationdomain;
        this.programToNotificationRelationService = programToNotificationRelationService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
        if($stateParams && $stateParams.accessType){
            this.programtonotificationrelationdomain.accessType = $stateParams.accessType
        }
        this.skillLevelMRUValues = this.dataService.getMRUList( "skillLevelMRU" );
        this.defectLocationMRUValues = this.dataService.getMRUList( "defectLocationMRU" );
        this.programtonotificationrelationdomain.deleteDisable = true;
        if(this.programtonotificationrelationdomain.accessType != "E"){
            this.programtonotificationrelationdomain.createNewDisable = true;
        }
        else{
            this.programtonotificationrelationdomain.createNewDisable = false;
        }
        this.programtonotificationrelationdomain.saveDataDisable = true;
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
        if ( this.programtonotificationrelationdomain.query.skillLevel ) {
            this.dataService.addMRUEntry( "skillLevelMRU", this.programtonotificationrelationdomain.query.skillLevel );
        }
        if ( this.programtonotificationrelationdomain.query.defectLocation ) {
            this.dataService.addMRUEntry( "defectLocationMRU", this.programtonotificationrelationdomain.query.defectLocation );
        }
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "critCode":          this.programtonotificationrelationdomain.query.critCode,
            "skillLevel":        this.programtonotificationrelationdomain.query.skillLevel,
            "defectLocation":    this.programtonotificationrelationdomain.query.defectLocation,
            "referenceLocation": this.programtonotificationrelationdomain.query.referenceLocation,
            "critDate":          this.programtonotificationrelationdomain.query.critDate ? this.dateToFrmtDate( this.programtonotificationrelationdomain.query.critDate ) : null,
            "whoModified":       this.programtonotificationrelationdomain.query.whoModified,
            "critStatus":        this.programtonotificationrelationdomain.query.critStatus,
            "requireRevision":  this.programtonotificationrelationdomain.query.revisionRequired,
            "approvedBy":        this.programtonotificationrelationdomain.query.approvedBy,
            "completedBy":       this.programtonotificationrelationdomain.query.completedBy,
            "dateApproved":      this.programtonotificationrelationdomain.query.dateApproved ? this.dateToFrmtDate( this.programtonotificationrelationdomain.query.dateApproved ) : this.programtonotificationrelationdomain.query.dateApproved,
            "dateCompleted":     this.programtonotificationrelationdomain.query.dateCompleted ? this.dateToFrmtDate( this.programtonotificationrelationdomain.query.dateCompleted ) : this.programtonotificationrelationdomain.query.dateCompleted
        };
        this.programToNotificationRelationService.queryProgramToNotificationRelation( params ).then( data => {
            if ( data.message ) {
                this.programToNotificationRelationQueryWarningMessage = this.vari[0][data.message] || data.message;
                angular.element( '#programToNotificationRelationQueryWarningMess' ).modal( 'show' );
            } else {
                this.programtonotificationrelationdomain.clear();
                this.programtonotificationrelationdomain.criteriaGridData = data.commonCriteriaList;
                for ( let row of this.programtonotificationrelationdomain.criteriaGridData ) {
                    row.isInstTextRevised = 'F';
                    row.isReviewTextRevised = 'F';
                }
                this.programtonotificationrelationdomain.newQueryExecuted = true;
                this.programtonotificationrelationdomain.modifiedCritRecord = null;
                this.$state.go( 'app.programtonotificationrelation.programtonotificationrelationlist' );
            }
        } );
    }

    queryClear () {
        this.programtonotificationrelationdomain.query = {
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
        // this.programtonotificationrelationdomain.clear();
    }

    clickWarningOk () {
    }
}

export default ProgramToNotificationRelationQueryController;
