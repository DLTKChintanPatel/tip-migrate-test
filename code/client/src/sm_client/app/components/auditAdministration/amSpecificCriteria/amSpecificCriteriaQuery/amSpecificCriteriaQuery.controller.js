// LINT_TAG 55DA90541316BAE5700B2A4D3416022480D22DA309D747D8452D3EC8842D1C
'use strict';
import $log from 'hlog';
import AmSpecificCriteriaController from '../amSpecificCriteria.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openLocationFindForm } from '../../../common/locationFindForm/locationFindForm.controller';
import { openAuditTypeFindForm } from '../../../common/auditTypeFindForm/auditTypeFindForm.controller';

class AmSpecificCriteriaQueryController extends AmSpecificCriteriaController {
    constructor ( amSpecificCriteriaService, dataService, amspecificcriteriadomain, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super( 'amSpecificCriteriaQuery', dataService, amspecificcriteriadomain, amSpecificCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService );

        this.amSpecificCriteriaService = amSpecificCriteriaService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;

        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        this.siteCodeMRUValues = this.dataService.getMRUList('siteCodeMRU');

        this.locationCodeMRUValues = [];
        this.domain.deleteDisable = true;
        if (this.domain.accessType != "E") {
            this.domain.createNewDisable = true;
        } else {
            this.domain.createNewDisable = false;
        }
        this.domain.saveDataDisable = true;

        if (this.domain.query.active !== false) {
            this.domain.query.active = true;
        }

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
        if (this.domain.query.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.query.partNumber);
        }
        if (this.domain.query.supplierNumber) {
            this.dataService.addMRUEntry('supplierMRU', this.domain.query.supplierNumber);
        }
        if ( this.domain.query.siteCode ) {
            this.dataService.addMRUEntry( "siteCodeMRU", this.domain.query.siteCode );
        }

        let params = {
            "businessUnit": this.userData.businessUnit,
            "critCode":     this.domain.query.critCode,
            "partNumber":   this.domain.query.partNumber,
            "supplier":     this.domain.query.supplierNumber,
            "siteCode":     this.domain.query.siteCode,
            "location":     this.domain.query.locationCode,
            "auditType":    this.domain.query.auditType,
            "orderBy":      this.domain.query.orderBy,
            "rStatus":      this.domain.query.active ? 'A' : 'I',
            "queryLbu":     this.domain.query.usingChildren
        };
        this.amSpecificCriteriaService.queryAmSpecificCriteria( params ).then( data => {
            $log.info("queryAmSpecificCriteria result: ", data);
            if ( data.message ) {
                this.amSpecificCriteriaQueryWarningMessage = this.vari[0][data.message] || data.message;
                angular.element( '#amSpecificCriteriaQueryWarningMess' ).modal( 'show' );
            } else {
                this.domain.clear();
                this.domain.criteriaGridData = data.amCriteriaList;
                for ( let row of this.domain.criteriaGridData ) {
                    row.isInstTextRevised = 'F';
                }
                if (this.domain.criteriaGridData && this.domain.criteriaGridData.length) {
                    this.domain.currentCritRecordIndex = 0;
                }
                this.domain.newQueryExecuted = true;
                this.domain.modifiedCritRecord = null;
                this.$state.go( 'app.amspecificcriteria.amspecificcriterialist' );
            }
        } );
    }

    queryClear () {
        this.domain.query = {
            "businessUnit":   '',
            "critCode":       '',
            "partNumber":     '',
            "supplierNumber": '',
            "siteCode":       '',
            "locationCode":   '',
            "auditType":      '',
            "orderBy":        '',
            "active":         true,
            "usingChildren":  false
        };
        this.updatedSupplier();
        // this.domain.clear();
    }

    openPartNumberFind() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK ( row ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (row && row[0].partNumber) {
            this.domain.query.partNumber = row[0].partNumber;
        }
    }

    openSupplierFind() {
        openSupplierFindForm(this);
        angular.element('#supplierQuery').modal('show');
    }

    supplierFindFormGridClickOK(row) {
        angular.element('#supplierQuery').modal('hide');
        if (row) {
            this.domain.query.supplierNumber = row.supplierNumber;
            this.updatedSupplier();
        }
    }

    openLocationFind() {
        openLocationFindForm(this, { "moduleType": 'AM' }, false);
        angular.element('#locationQuery').modal('show');
    }

    locationFindFormGridClickOK(row) {
        angular.element('#locationQuery').modal('hide');
        this.domain.query.locationCode = row[0].locateCode;
    }

    openAuditTypeFind() {
        openAuditTypeFindForm(this, false);
        angular.element('#auditTypeQuery').modal('show');
    }

    auditTypeFindFormGridClickOK(row) {
        angular.element('#auditTypeQuery').modal('hide');
        this.domain.query.auditType = row.auditTypeCode;
    }

    clickWarningOk () {
    }

    updatedSupplier() {
        this.domain.query.siteCode = "";
        this.validateSupplierAndGetSiteCodes();
    }

    validateSupplierAndGetSiteCodes() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "supplier":     this.domain.query.supplierNumber
        };
        this.dataService.getSupplierName(params).then(data => {
            $log.info("getSupplierName result: ", data);
            this.siteCodeList = data.data.siteCodeList ? data.data.siteCodeList : [];
            if (this.siteCodeList && this.siteCodeList.length && this.siteCodeList.length == 1) {
                this.domain.query.siteCode = this.siteCodeList[0];
            }
        });
    }
}

export default AmSpecificCriteriaQueryController;
