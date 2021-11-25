// LINT_TAG D98D62A61EED43FAE44EC9F4456A9639D4C0C58779C07DABF726A554B9B69AB3
'use strict';
import $log from 'hlog';
import AmCommonCriteriaController from '../amCommonCriteria.controller';

class AmCommonCriteriaQueryController extends AmCommonCriteriaController {
    constructor ( amCommonCriteriaService, dataService, amcommoncriteriadomain, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'amCommonCriteriaQuery', dataService, amcommoncriteriadomain, amCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout );

        this.amCommonCriteriaService = amCommonCriteriaService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.skillLevelMRUValues = this.dataService.getMRUList( "skillLevelMRU" );
        this.defectLocationMRUValues = this.dataService.getMRUList( "defectLocationMRU" );
        this.domain.deleteDisable = true;
        if (this.domain.accessType != "E") {
            this.domain.createNewDisable = true;
        } else {
            this.domain.createNewDisable = false;
        }
        this.domain.saveDataDisable = true;
        //this.updateButtons();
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
            "businessUnit":   this.userData.businessUnit,
            "commonCritCode": this.domain.query.critCode || "",
            "description":    this.domain.query.critDesc || "",
            "rStatus":        this.domain.query.active ? 'A' : 'I',
            "usingChildren":  this.domain.query.usingChildren
        };
        this.amCommonCriteriaService.getAmCommonCriteriaList( params ).then( data => {
            if ( data.message ) {
                this.amCommonCriteriaQueryWarningMessage = this.vari[0][data.message] || data.message;
                angular.element( '#amCommonCriteriaQueryWarningMess' ).modal( 'show' );
            } else {
                this.domain.clear();
                this.domain.criteriaGridData = data.auditCommonCriteriaList;
                for ( let row of this.domain.criteriaGridData ) {
                    row.isInstTextRevised = 'F';
                }
                this.domain.newQueryExecuted = true;
                this.domain.modifiedCritRecord = null;
                this.$state.go( 'app.amcommoncriteria.amcommoncriterialist' );
            }
        } );
    }

    queryClear () {
        this.domain.query = {
            "critCode":      "",
            "description":   "",
            "businessUnit":  this.userData.businessUnit,
            "active":        true,
            "usingChildren": false
        };
        // this.domain.clear();
    }

    clickWarningOk () {
    }
}

export default AmCommonCriteriaQueryController;
