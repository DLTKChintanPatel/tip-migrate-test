// LINT_TAG 4298121F8AB10F73F1D1BF89A53D5B29C10A3CD4DB7052803B0DD9CC439FB664
'use strict';
import $log from 'hlog';
import LetterDistributionController from '../letterDistribution.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';

class LetterDistributionQueryController extends LetterDistributionController {
    constructor(letterDistributionQueryService, dataService, $state, letterDistributionDomain, $stateParams, $q, $scope, $timeout, letterDistributionService, messageDialogBoxService) {
        super("letterdistributionquery", letterDistributionService, dataService, $state, letterDistributionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.letterDistributionQueryService = letterDistributionQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = letterDistributionDomain;
        this.messageDialogBoxService = messageDialogBoxService;

        let self = this;
        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );

        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
            if (this.domain.accessType != "E") {
                this.domain.readOnly = true;
            } else {
                this.domain.readOnly = false;
            }
        }
        this.setDefaultQueryData();
    }

    setDefaultQueryData() {
        this.domain.queryData = {
            "active":               true,
            "distributionName":     "",
            "description":          "",
            "supplier":             "",
            "supplierType":         "",
            "srCategory":           "",
            "printGroup":           "",
            "mrpStatus":            "",
            "automateDistribution": undefined,
        };
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData.active = true;
    }

    queryData() {
        $log.info( 'queryData' );
        //update params
        let params = {
            "rStatus":          this.domain.queryData.active ? "A" : "I",
            "businessUnit":     this.userData.businessUnit,
            "distributionName": this.domain.queryData.distributionName,
            "description":      this.domain.queryData.description,
            "supplier":         this.domain.queryData.supplier,
            "supplierType":     this.domain.queryData.supplierType.vendorType
                ? this.domain.queryData.supplierType.vendorType
                : "",
            "srCategory": this.domain.queryData.srCategory.srCategory
                ? this.domain.queryData.srCategory.srCategory
                : "",
            "printGroup":           this.domain.queryData.printGroup,
            "mrpStatus":            this.domain.queryData.mrpStatus,
            "automateDistribution": (this.domain.queryData.automateDistribution == true
                || this.domain.queryData.automateDistribution == false)
                ? ((this.domain.queryData.automateDistribution == true) ? "T" : "F")
                : undefined,
        };
        this.letterDistributionQueryService.getLetterDistributionList( params )
            .then( data => {
                $log.info( 'letterDistributionList: ', data );
                if ( data.message ) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.srLetterDistributionList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.$state.go('app.suppliermanagement.letterdistribution.letterdistributionlist');
                }
            } );
    }

    openSupplierFindForm() {
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
    }

    supplierFindFormGridClickOK(supplierRowData) {
        this.domain.queryData.supplier = supplierRowData.supplierNumber;
    }
}

export default LetterDistributionQueryController;
