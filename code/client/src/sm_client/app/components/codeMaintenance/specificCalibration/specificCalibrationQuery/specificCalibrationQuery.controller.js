// LINT_TAG D6ECCFA3506C25B9A34A2C581701CDAA55E68B08FD612F2AB767CAC2B88BA028
'use strict';
import $log from 'hlog';
import SpecificCalibrationController from '../specificCalibration.controller';

class SpecificCalibrationQueryController extends SpecificCalibrationController {
    constructor ( specificCalibrationService, dataService, specificcalibrationdomain, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'specificCalibrationQuery', dataService, specificcalibrationdomain, specificCalibrationService, $state, $stateParams, $q, $scope, $location, $timeout );

        this.specificcalibrationdomain = specificcalibrationdomain;
        this.specificCalibrationService = specificCalibrationService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
        if($stateParams && $stateParams.accessType){
            this.specificcalibrationdomain.accessType = $stateParams.accessType
        }
        this.skillLevelMRUValues = this.dataService.getMRUList( "skillLevelMRU" );
        this.defectLocationMRUValues = this.dataService.getMRUList( "defectLocationMRU" );
        this.specificcalibrationdomain.deleteDisable = true;
        if(this.specificcalibrationdomain.accessType != "E"){
            this.specificcalibrationdomain.createNewDisable = true;
        }
        else{
            this.specificcalibrationdomain.createNewDisable = false;
        }
        this.specificcalibrationdomain.saveDataDisable = true;
        this.updateButtons();
        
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
        if ( this.specificcalibrationdomain.query.skillLevel ) {
            this.dataService.addMRUEntry( "skillLevelMRU", this.specificcalibrationdomain.query.skillLevel );
        }
        if ( this.specificcalibrationdomain.query.defectLocation ) {
            this.dataService.addMRUEntry( "defectLocationMRU", this.specificcalibrationdomain.query.defectLocation );
        }
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "critCode":          this.specificcalibrationdomain.query.critCode,
            "skillLevel":        this.specificcalibrationdomain.query.skillLevel,
            "defectLocation":    this.specificcalibrationdomain.query.defectLocation,
            "referenceLocation": this.specificcalibrationdomain.query.referenceLocation,
            "critDate":          this.specificcalibrationdomain.query.critDate ? this.dateToFrmtDate( this.specificcalibrationdomain.query.critDate ) : null,
            "whoModified":       this.specificcalibrationdomain.query.whoModified,
            "critStatus":        this.specificcalibrationdomain.query.critStatus,
            "requireRevision":  this.specificcalibrationdomain.query.revisionRequired,
            "approvedBy":        this.specificcalibrationdomain.query.approvedBy,
            "completedBy":       this.specificcalibrationdomain.query.completedBy,
            "dateApproved":      this.specificcalibrationdomain.query.dateApproved ? this.dateToFrmtDate( this.specificcalibrationdomain.query.dateApproved ) : this.specificcalibrationdomain.query.dateApproved,
            "dateCompleted":     this.specificcalibrationdomain.query.dateCompleted ? this.dateToFrmtDate( this.specificcalibrationdomain.query.dateCompleted ) : this.specificcalibrationdomain.query.dateCompleted
        };
        this.specificCalibrationService.querySpecificCalibration( params ).then( data => {
            if ( data.message ) {
                this.specificCalibrationQueryWarningMessage = this.vari[0][data.message] || data.message;
                angular.element( '#specificCalibrationQueryWarningMess' ).modal( 'show' );
            } else {
                this.specificcalibrationdomain.clear();
                this.specificcalibrationdomain.criteriaGridData = data.commonCriteriaList;
                for ( let row of this.specificcalibrationdomain.criteriaGridData ) {
                    row.isInstTextRevised = 'F';
                    row.isReviewTextRevised = 'F';
                }
                this.specificcalibrationdomain.newQueryExecuted = true;
                this.specificcalibrationdomain.modifiedCritRecord = null;
                this.$state.go( 'app.specificcalibration.specificcalibrationlist' );
            }
        } );
    }

    queryClear () {
        this.specificcalibrationdomain.query = {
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
        // this.specificcalibrationdomain.clear();
    }

    clickWarningOk () {
    }
}

export default SpecificCalibrationQueryController;
