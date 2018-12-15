// LINT_TAG D6ECCFA3506C25B9A34A2C581701CDAA55E68B08FD612F2AB767CAC2B88BA028
'use strict';
import $log from 'hlog';
import CommonCalibrationController from '../commonCalibration.controller';

class CommonCalibrationQueryController extends CommonCalibrationController {
    constructor ( commonCalibrationService, dataService, commoncalibrationdomain, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'commonCalibrationQuery', dataService, commoncalibrationdomain, commonCalibrationService, $state, $stateParams, $q, $scope, $location, $timeout );

        this.commoncalibrationdomain = commoncalibrationdomain;
        this.commonCalibrationService = commonCalibrationService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
        if($stateParams && $stateParams.accessType){
            this.commoncalibrationdomain.accessType = $stateParams.accessType
        }
        this.skillLevelMRUValues = this.dataService.getMRUList( "skillLevelMRU" );
        this.defectLocationMRUValues = this.dataService.getMRUList( "defectLocationMRU" );
        this.commoncalibrationdomain.deleteDisable = true;
        if(this.commoncalibrationdomain.accessType != "E"){
            this.commoncalibrationdomain.createNewDisable = true;
        }
        else{
            this.commoncalibrationdomain.createNewDisable = false;
        }
        this.commoncalibrationdomain.saveDataDisable = true;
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
        if ( this.commoncalibrationdomain.query.skillLevel ) {
            this.dataService.addMRUEntry( "skillLevelMRU", this.commoncalibrationdomain.query.skillLevel );
        }
        if ( this.commoncalibrationdomain.query.defectLocation ) {
            this.dataService.addMRUEntry( "defectLocationMRU", this.commoncalibrationdomain.query.defectLocation );
        }
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "critCode":          this.commoncalibrationdomain.query.critCode,
            "skillLevel":        this.commoncalibrationdomain.query.skillLevel,
            "defectLocation":    this.commoncalibrationdomain.query.defectLocation,
            "referenceLocation": this.commoncalibrationdomain.query.referenceLocation,
            "critDate":          this.commoncalibrationdomain.query.critDate ? this.dateToFrmtDate( this.commoncalibrationdomain.query.critDate ) : null,
            "whoModified":       this.commoncalibrationdomain.query.whoModified,
            "critStatus":        this.commoncalibrationdomain.query.critStatus,
            "requireRevision":  this.commoncalibrationdomain.query.revisionRequired,
            "approvedBy":        this.commoncalibrationdomain.query.approvedBy,
            "completedBy":       this.commoncalibrationdomain.query.completedBy,
            "dateApproved":      this.commoncalibrationdomain.query.dateApproved ? this.dateToFrmtDate( this.commoncalibrationdomain.query.dateApproved ) : this.commoncalibrationdomain.query.dateApproved,
            "dateCompleted":     this.commoncalibrationdomain.query.dateCompleted ? this.dateToFrmtDate( this.commoncalibrationdomain.query.dateCompleted ) : this.commoncalibrationdomain.query.dateCompleted
        };
        this.commonCalibrationService.queryCommonCalibration( params ).then( data => {
            if ( data.message ) {
                this.commonCalibrationQueryWarningMessage = this.vari[0][data.message] || data.message;
                angular.element( '#commonCalibrationQueryWarningMess' ).modal( 'show' );
            } else {
                this.commoncalibrationdomain.clear();
                this.commoncalibrationdomain.criteriaGridData = data.commonCriteriaList;
                for ( let row of this.commoncalibrationdomain.criteriaGridData ) {
                    row.isInstTextRevised = 'F';
                    row.isReviewTextRevised = 'F';
                }
                this.commoncalibrationdomain.newQueryExecuted = true;
                this.commoncalibrationdomain.modifiedCritRecord = null;
                this.$state.go( 'app.commoncalibration.commoncalibrationlist' );
            }
        } );
    }

    queryClear () {
        this.commoncalibrationdomain.query = {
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
        // this.commoncalibrationdomain.clear();
    }

    clickWarningOk () {
    }
}

export default CommonCalibrationQueryController;
