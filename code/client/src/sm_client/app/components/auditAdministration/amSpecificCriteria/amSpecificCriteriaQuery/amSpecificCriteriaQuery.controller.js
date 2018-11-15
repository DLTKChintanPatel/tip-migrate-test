// LINT_TAG 9876EAF2656C84648C359A36E8E5CFDA9244A207A2CAD6C83AFC4DE0AA526F67
'use strict';
import $log from 'hlog';
import AmSpecificCriteriaController from '../amSpecificCriteria.controller';

class AmSpecificCriteriaQueryController extends AmSpecificCriteriaController {
    constructor ( amSpecificCriteriaService, dataService, amspecificcriteriadomain, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'amSpecificCriteriaQuery', dataService, amspecificcriteriadomain, amSpecificCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout );

        this.amspecificcriteriadomain = amspecificcriteriadomain;
        this.amSpecificCriteriaService = amSpecificCriteriaService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
        if($stateParams && $stateParams.accessType){
            this.amspecificcriteriadomain.accessType = $stateParams.accessType
        }
        this.siteCodeMRUValues = this.dataService.getMRUList('siteCodeMRU');
        this.locationCodeMRUValues = [];
        this.amspecificcriteriadomain.deleteDisable = true;
        if(this.amspecificcriteriadomain.accessType != "E"){
            this.amspecificcriteriadomain.createNewDisable = true;
        }
        else{
            this.amspecificcriteriadomain.createNewDisable = false;
        }
        this.amspecificcriteriadomain.saveDataDisable = true;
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
        if ( this.amspecificcriteriadomain.query.siteCode ) {
            this.dataService.addMRUEntry( "siteCodeMRU", this.amspecificcriteriadomain.query.siteCode );
        }
        let params = {
            "businessUnit": this.userData.businessUnit,
            "critCode": this.amspecificcriteriadomain.query.critCode,
            "partNumber": this.amspecificcriteriadomain.query.partNumber,
            "supplierNumber": this.amspecificcriteriadomain.query.supplierNumber,
            "siteCode": this.amspecificcriteriadomain.query.siteCode,
            "locationCode": this.amspecificcriteriadomain.query.locationCode,
            "auditType": this.amspecificcriteriadomain.query.auditType,
            "orderBy": this.amspecificcriteriadomain.query.orderBy
        };
        this.amSpecificCriteriaService.queryAmSpecificCriteria( params ).then( data => {
            if ( data.message ) {
                this.amSpecificCriteriaQueryWarningMessage = this.vari[0][data.message] || data.message;
                angular.element( '#amSpecificCriteriaQueryWarningMess' ).modal( 'show' );
            } else {
                this.amspecificcriteriadomain.clear();
                this.amspecificcriteriadomain.criteriaGridData = data.commonCriteriaList;
                for ( let row of this.amspecificcriteriadomain.criteriaGridData ) {
                    row.isInstTextRevised = 'F';
                    row.isReviewTextRevised = 'F';
                }
                this.amspecificcriteriadomain.newQueryExecuted = true;
                this.amspecificcriteriadomain.modifiedCritRecord = null;
                this.$state.go( 'app.amspecificcriteria.amspecificcriterialist' );
            }
        } );
    }

    queryClear () {
        this.amspecificcriteriadomain.query = {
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
        // this.amspecificcriteriadomain.clear();
    }

    clickWarningOk () {
    }
}

export default AmSpecificCriteriaQueryController;
