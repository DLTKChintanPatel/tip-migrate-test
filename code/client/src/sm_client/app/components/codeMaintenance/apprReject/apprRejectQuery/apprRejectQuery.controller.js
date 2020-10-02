// LINT_TAG 8E64C1C076D8F20381A66A338E7923A4948061A69D7C8B6E6C2C7EFF989542DB
'use strict';
import $log from 'hlog';
import ApprRejectController from '../apprReject.controller';

class ApprRejectQueryController extends ApprRejectController {
    constructor(apprRejectQueryService, dataService, $state, apprrejectdomain, $stateParams, $q, $scope, $location, $timeout, apprrejectservice, messageDialogBoxService) {
        super(apprRejectQueryService, dataService, $state, apprrejectdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.apprRejectQueryService = apprRejectQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.apprRejectService = apprrejectservice;
        this.domain = apprrejectdomain;

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "apprRejectQuery": {
                "apprReject":     this.domain.queryData.apprReject,
                "apprRejectDesc": this.domain.queryData.apprRejectDesc,
                "appliesToCa":    this.domain.queryData.appliesToCa == true ? "T" : this.domain.queryData.appliesToCa == false ? "F" : null,
                "appliesToCh":    this.domain.queryData.appliesToCh == true ? "T" : this.domain.queryData.appliesToCh == false ? "F" : null,
                "appliesToDm":    this.domain.queryData.appliesToDm == true ? "T" : this.domain.queryData.appliesToDm == false ? "F" : null,
                "appliesToNc":    this.domain.queryData.appliesToNc == true ? "T" : this.domain.queryData.appliesToNc == false ? "F" : null
            },
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getApprRejectList( params )
            .then( data => {
                $log.info( 'apprRejectList: ', data );
                if ( data.data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.data.apprRejectList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default ApprRejectQueryController;
