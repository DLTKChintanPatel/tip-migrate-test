// LINT_TAG 62D58CAC2F2BC243F50DF39E30C98C60A6464AD68071299C29652F072BB43177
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
                "apprRejectDesc": this.domain.queryData.apprRejectDesc,
                "appliesToCa":    this.domain.queryData.appliesToCa == true ? "T" : this.domain.queryData.appliesToCa == false ? "F" : null,
                "appliesToCh":    this.domain.queryData.appliesToCh == true ? "T" : this.domain.queryData.appliesToCh == false ? "F" : null,
                "appliesToDm":    this.domain.queryData.appliesToDm == true ? "T" : this.domain.queryData.appliesToDm == false ? "F" : null,
                "appliesToNc":    this.domain.queryData.appliesToNc == true ? "T" : this.domain.queryData.appliesToNc == false ? "F" : null
                "apprRejectReason": this.domain.queryData.apprRejectReason,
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
