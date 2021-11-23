// LINT_TAG 7243A1479EC0DB2911D9D8F7979F7D705CC0DB87F0F6482A9DD841923F1277E5
'use strict';
import $log from 'hlog';
import ApprRejectController from '../apprReject.controller';

class ApprRejectQueryController extends ApprRejectController {
    constructor(apprrejectservice, dataService, $state, apprrejectdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super(apprrejectservice, dataService, $state, apprrejectdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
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
        this.domain.queryData.usingChildren = false;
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
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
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
