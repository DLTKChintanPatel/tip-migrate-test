// LINT_TAG 757B03A5C8AA8C1E8DC8A20427EF7F36D8A652A5E494F8A0F3C9B8EF56625D8A
'use strict';
import $log from 'hlog';
import CorrectiveActionCodeController from '../correctiveActionCode.controller';

class CorrectiveActionCodeQueryController extends CorrectiveActionCodeController {
    constructor(correctiveActionCodeQueryService, dataService, $state, correctiveactioncodedomain, $stateParams, $q, $scope, $location, $timeout, correctiveactioncodeservice, messageDialogBoxService) {
        super(correctiveActionCodeQueryService, dataService, $state, correctiveactioncodedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.correctiveActionCodeQueryService = correctiveActionCodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.correctiveActionCodeService = correctiveactioncodeservice;
        this.domain = correctiveactioncodedomain;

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
            "correctCode":     this.domain.queryData.correctCode,
            "correctLongDesc": this.domain.queryData.correctLongDesc,
            "ncTrace":         this.domain.queryData.ncTrace == true ? "T" : this.domain.queryData.ncTrace == false ? "F" : null,
            "caTrace":         this.domain.queryData.caTrace == true ? "T" : this.domain.queryData.caTrace == false ? "F" : null,
            "chTrace":         this.domain.queryData.chTrace == true ? "T" : this.domain.queryData.chTrace == false ? "F" : null,
            "appliesToFracas": this.domain.queryData.appliesToFracas == true ? "T" : this.domain.queryData.appliesToFracas == false ? "F" : null,
            "appliesToSpr":    null,
            "rStatus":         this.domain.active == true ? "A" : "I",
            "businessUnit":    this.userData.businessUnit,
            "queryLbu":        this.domain.queryData.usingChildren
        };
        this.dataService.getCorrectiveActionCodeList( params )
            .then( data => {
                $log.info( 'getCorrectiveActionCodeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.correctiveRecordList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}

export default CorrectiveActionCodeQueryController;
