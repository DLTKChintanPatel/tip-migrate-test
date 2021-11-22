// LINT_TAG 11DFE5AD36891EE707A60E91744CD228AFA75A84DA3548B425045A9967EC54B
'use strict';
import $log from 'hlog';
import ComplaintCodeController from '../complaintCode.controller';

class ComplaintCodeQueryController extends ComplaintCodeController {
    constructor(complaintCodeQueryService, dataService, $state, complaintcodedomain, $stateParams, $q, $scope, $location, $timeout, complaintcodeservice, messageDialogBoxService) {
        super(complaintCodeQueryService, dataService, $state, complaintcodedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.complaintCodeQueryService = complaintCodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.complaintCodeService = complaintcodeservice;
        this.domain = complaintcodedomain;

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.active = true;
        this.domain.queryData.usingChildren = false;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "complaintCode": this.domain.queryData.complaintCode,
            "complaintDesc": this.domain.queryData.complaintDesc,
            "rStatus":       this.domain.active == true ? "A" : "I",
            "businessUnit":  this.userData.businessUnit,
            "queryLbu":      this.domain.queryData.usingChildren
        };
        this.dataService.getComplaintCodeList( params )
            .then( data => {
                $log.info( 'getComplaintCodeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.complaintRecordList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}

export default ComplaintCodeQueryController;
