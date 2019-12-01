// LINT_TAG 44E83244389942BD0B613C79EB309D45B2934A82615312663F6F6DC851EF009B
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
            "appliesToSpr":    this.domain.queryData.appliesToSpr == true ? "T" : this.domain.queryData.appliesToSpr == false ? "F" : null,
            "rStatus":         this.domain.active == true ? "A" : "I",
            "businessUnit":    this.userData.businessUnit
        };
        this.dataService.getCorrectiveActionCodeList( params )
            .then( data => {
                $log.info( 'getCorrectiveActionCodeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.correctiveRecordList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default CorrectiveActionCodeQueryController;
