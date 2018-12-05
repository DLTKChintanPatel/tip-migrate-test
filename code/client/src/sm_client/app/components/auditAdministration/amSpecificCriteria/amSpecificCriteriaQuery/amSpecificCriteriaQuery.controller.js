// LINT_TAG 3B2A0B71BC90F75C6794B094EAA2E1688B8706D23CBECC97F65381E4BA5E4413
'use strict';
import $log from 'hlog';
import AmSpecificCriteriaController from '../amSpecificCriteria.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openLocationFindForm } from '../../../common/locationFindForm/locationFindForm.controller';
import { openAuditTypeFindForm } from '../../../common/auditTypeFindForm/auditTypeFindForm.controller';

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

        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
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
            "supplier": this.amspecificcriteriadomain.query.supplierNumber,
            "siteCode": this.amspecificcriteriadomain.query.siteCode,
            "location": this.amspecificcriteriadomain.query.locationCode,
            "auditType": this.amspecificcriteriadomain.query.auditType,
            "orderBy": this.amspecificcriteriadomain.query.orderBy,
            "rStatus": "A" // String I or A Add reactivate button which hits update endpoint with record 
        };
        this.amSpecificCriteriaService.queryAmSpecificCriteria( params ).then( data => {
            if ( data.message ) {
                this.amSpecificCriteriaQueryWarningMessage = this.vari[0][data.message] || data.message;
                angular.element( '#amSpecificCriteriaQueryWarningMess' ).modal( 'show' );
            } else {
                this.amspecificcriteriadomain.clear();
                this.amspecificcriteriadomain.criteriaGridData = data.amCriteriaList;
                for ( let row of this.amspecificcriteriadomain.criteriaGridData ) {
                    row.isInstTextRevised = 'F';
                }
                this.amspecificcriteriadomain.newQueryExecuted = true;
                this.amspecificcriteriadomain.modifiedCritRecord = null;
                this.$state.go( 'app.amspecificcriteria.amspecificcriterialist' );
            }
        } );
    }

    queryClear () {
        this.amspecificcriteriadomain.query = {
            "businessUnit": '',
            "critCode": '',
            "partNumber": '',
            "supplierNumber": '',
            "siteCode": '',
            "locationCode": '',
            "auditType": '',
            "orderBy": ''
        };
        // this.amspecificcriteriadomain.clear();
    }

    openPartNumberFind() {
        openPartNumberFindForm(this, true);
        angular.element('#partNumberQuery').modal('show')
    }

    partNumberFindFormGridClickOK ( row ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if(row && row[0].partNumber){
            this.amspecificcriteriadomain.query.partNumber = row[0].partNumber;
        }
    }

    openSupplierFind() {
        openSupplierFindForm(this);
        angular.element('#supplierQuery').modal('show');
    }

    supplierFindFormGridClickOK(row) {
        angular.element('#supplierQuery').modal('hide');
        if (row) {
            this.amspecificcriteriadomain.query.supplierNumber = row.supplierNumber;
        }
    }

    validateSupplierAndGetSiteCodes() {
        // No action needed.
    }

    openLocationFind() {
        openLocationFindForm(this, {moduleType: 'AM'}, false);
        angular.element('#locationQuery').modal('show');
    }

    locationFindFormGridClickOK(row) {
        angular.element('#locationQuery').modal('hide');
        this.amspecificcriteriadomain.query.locationCode = row[0].locateCode;
    }

    openAuditTypeFind() {
        openAuditTypeFindForm(this, false);
        angular.element('#auditTypeQuery').modal('show');
    }

    auditTypeFindFormGridClickOK(row) {
        angular.element('#auditTypeQuery').modal('hide');
        this.amspecificcriteriadomain.query.auditType = row.auditTypeCode;
    }

    clickWarningOk () {
    }
}

export default AmSpecificCriteriaQueryController;
