// LINT_TAG 715E902EE2A3C25CFE01509B15970690D0FCF3D1F2D8FBDB365B564BA95A41C3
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
            "businessUnit": this.userData.businessUnit
        };
        // this.amcommoncriteriadomain.clear();
    }

    clickWarningOk () {
    }
}

export default AmCommonCriteriaQueryController;
