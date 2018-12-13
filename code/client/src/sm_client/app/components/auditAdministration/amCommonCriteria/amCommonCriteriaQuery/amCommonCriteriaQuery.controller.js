// LINT_TAG D91095BE4C6F8A1F99B8ACCC3EED1F177606B9DEFB8898CC489620315B3457FC
'use strict';
import $log from 'hlog';
import AmCommonCriteriaController from '../amCommonCriteria.controller';

class AmCommonCriteriaQueryController extends AmCommonCriteriaController {
    constructor ( amCommonCriteriaService, dataService, amcommoncriteriadomain, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'amCommonCriteriaQuery', dataService, amcommoncriteriadomain, amCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout );

        this.amcommoncriteriadomain = amcommoncriteriadomain;
        this.amCommonCriteriaService = amCommonCriteriaService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
        if($stateParams && $stateParams.accessType){
            this.amcommoncriteriadomain.accessType = $stateParams.accessType
        }
        this.skillLevelMRUValues = this.dataService.getMRUList( "skillLevelMRU" );
        this.defectLocationMRUValues = this.dataService.getMRUList( "defectLocationMRU" );
        this.amcommoncriteriadomain.deleteDisable = true;
        if(this.amcommoncriteriadomain.accessType != "E"){
            this.amcommoncriteriadomain.createNewDisable = true;
        }
        else{
            this.amcommoncriteriadomain.createNewDisable = false;
        }
        this.amcommoncriteriadomain.saveDataDisable = true;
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
        let params = {
            "businessUnit": this.userData.businessUnit,
            "commonCritCode": this.amcommoncriteriadomain.query.critCode || "",
            "description": this.amcommoncriteriadomain.query.critDesc || "",
            "rStatus": this.amcommoncriteriadomain.query.active ? 'A' : 'I'
        };
        this.amCommonCriteriaService.getAmCommonCriteriaList( params ).then( data => {
            if ( data.message ) {
                this.amCommonCriteriaQueryWarningMessage = this.vari[0][data.message] || data.message;
                angular.element( '#amCommonCriteriaQueryWarningMess' ).modal( 'show' );
            } else {
                this.amcommoncriteriadomain.clear();
                this.amcommoncriteriadomain.criteriaGridData = data.auditCommonCriteriaList;
                for ( let row of this.amcommoncriteriadomain.criteriaGridData ) {
                    row.isInstTextRevised = 'F';
                }
                this.amcommoncriteriadomain.newQueryExecuted = true;
                this.amcommoncriteriadomain.modifiedCritRecord = null;
                this.$state.go( 'app.amcommoncriteria.amcommoncriterialist' );
            }
        } );
    }

    queryClear () {
        this.amcommoncriteriadomain.query = {
            "critCode":          "",
            "description":        "",
            "businessUnit": this.userData.businessUnit,
            "active" : true,
        };
        // this.amcommoncriteriadomain.clear();
    }

    clickWarningOk () {
    }
}

export default AmCommonCriteriaQueryController;
