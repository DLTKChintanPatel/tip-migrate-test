// LINT_TAG ECC9873544883F545EB55853CCE5604E0B12D169E6CE373C8C67E323EB3BC03D
'use strict';
import $log from 'hlog';
import CommodityCodeController from '../commodityCode.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';

class CommodityCodeQueryController extends CommodityCodeController {
    constructor(commodityCodeQueryService, dataService, $state, commoditycodedomain, $stateParams, $q, $scope, $compile, $location, $timeout, commoditycodeservice, messageDialogBoxService) {
        super(commodityCodeQueryService, dataService, $state, commoditycodedomain, $stateParams, $q, $scope, $compile, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.commodityCodeQueryService = commodityCodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.commodityCodeService = commoditycodeservice;
        this.domain = commoditycodedomain;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            $log.info( 'recordChanged' );
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.active = true;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "commRefNum":       this.domain.queryData.commRefNum ? this.domain.queryData.commRefNum : null,
            "commDesc":         this.domain.queryData.commDesc ? this.domain.queryData.commDesc : null,
            "loginId":          this.domain.queryData.loginId ? this.domain.queryData.loginId : null,
            "clauseCode":       this.domain.queryData.clauseCode ? this.domain.queryData.clauseCode : null,
            "opportunityCount": this.domain.queryData.opportunityCount,
            "RStatus":          this.domain.active == true ? "A" : "I",
            "businessUnit":     this.userData.businessUnit,
        };
        this.listCommodityCodes( params )
            .then( data => {
                $log.info( 'listCommodityCodes: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessCommodityCodeQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.commCodeList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listCommodityCodes( params ) {
        return this.dataService.listCommodityCodes(params).then(result => result.data);
    }

    openLoginIdForm() {
        angular.element("#loginIdQuery").modal("show");
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(selectedRow) {
        angular.element('#loginIdQuery').modal('hide');
        if (selectedRow && selectedRow[0].loginId) {
            this.domain.queryData.loginId = selectedRow[0].loginId;
        }
    }
}

export default CommodityCodeQueryController;
