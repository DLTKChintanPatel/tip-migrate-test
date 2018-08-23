// LINT_TAG F021407005F181A877A9B930F488568B6B16FE162AC05D1F60907FD5F80D1763
'use strict';
import $log from 'hlog';
import IpCommonCriteriaController from '../ipCommonCriteria.controller';

class IpCommonCriteriaQueryController extends IpCommonCriteriaController {
    constructor ( ipCommonCriteriaService, dataService, ipcommoncriteriadomain, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'ipCommonCriteriaQuery', dataService, ipcommoncriteriadomain, ipCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout );

        this.ipcommoncriteriadomain = ipcommoncriteriadomain;
        this.ipCommonCriteriaService = ipCommonCriteriaService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
        this.skillLevelMRUValues = this.dataService.getMRUList( "skillLevelMRU" );
        this.defectLocationMRUValues = this.dataService.getMRUList( "defectLocationMRU" );
        this.ipcommoncriteriadomain.deleteDisable = true;
        this.ipcommoncriteriadomain.createNewDisable = true;
        this.ipcommoncriteriadomain.saveDataDisable = true;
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
        if ( this.ipcommoncriteriadomain.query.skillLevel ) {
            this.dataService.addMRUEntry( "skillLevelMRU", this.ipcommoncriteriadomain.query.skillLevel );
        }
        if ( this.ipcommoncriteriadomain.query.defectLocation ) {
            this.dataService.addMRUEntry( "defectLocationMRU", this.ipcommoncriteriadomain.query.defectLocation );
        }
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "critCode":          this.ipcommoncriteriadomain.query.critCode,
            "skillLevel":        this.ipcommoncriteriadomain.query.skillLevel,
            "defectLocation":    this.ipcommoncriteriadomain.query.defectLocation,
            "referenceLocation": this.ipcommoncriteriadomain.query.referenceLocation,
            "critDate":          this.ipcommoncriteriadomain.query.critDate ? this.dateToFrmtDate( this.ipcommoncriteriadomain.query.critDate ) : null,
            "whoModified":       this.ipcommoncriteriadomain.query.whoModified,
            "critStatus":        this.ipcommoncriteriadomain.query.critStatus,
            "revisionRequired":  this.ipcommoncriteriadomain.query.revisionRequired,
            "approvedBy":        this.ipcommoncriteriadomain.query.approvedBy,
            "completedBy":       this.ipcommoncriteriadomain.query.completedBy,
            "dateApproved":      this.ipcommoncriteriadomain.query.dateApproved ? this.dateToFrmtDate( this.ipcommoncriteriadomain.query.dateApproved ) : this.ipcommoncriteriadomain.query.dateApproved,
            "dateCompleted":     this.ipcommoncriteriadomain.query.dateCompleted ? this.dateToFrmtDate( this.ipcommoncriteriadomain.query.dateCompleted ) : this.ipcommoncriteriadomain.query.dateCompleted
        };
        this.ipCommonCriteriaService.queryIpCommonCriteria( params ).then( data => {
            if ( data.message ) {
                this.ipCommonCriteriaQueryWarningMessage = this.vari[0][data.message] || data.message;
                angular.element( '#ipCommonCriteriaQueryWarningMess' ).modal( 'show' );
            } else {
                this.ipcommoncriteriadomain.clear();
                this.ipcommoncriteriadomain.criteriaGridData = data.commonCriteriaList;
                for ( let row of this.ipcommoncriteriadomain.criteriaGridData ) {
                    row.isInstTextRevised = 'F';
                    row.isReviewTextRevised = 'F';
                }
                this.ipcommoncriteriadomain.newQueryExecuted = true;
                this.ipcommoncriteriadomain.modifiedCritRecord = null;
                this.$state.go( 'app.ipcommoncriteria.ipcommoncriterialist' );
            }
        } );
    }

    queryClear () {
        this.ipcommoncriteriadomain.query = {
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
        // this.ipcommoncriteriadomain.clear();
    }

    clickWarningOk () {
    }
}

export default IpCommonCriteriaQueryController;
