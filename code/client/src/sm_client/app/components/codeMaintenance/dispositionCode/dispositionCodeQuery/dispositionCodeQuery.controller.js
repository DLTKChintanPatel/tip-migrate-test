// LINT_TAG D18ECDEEC6A5ECD37AD151F13B492FF1E5E7B47409576EC24A1D919F49681D6F
'use strict';
import $log from 'hlog';
import DispositionCodeController from '../dispositionCode.controller';

class DispositionCodeQueryController extends DispositionCodeController {
    constructor(dispositionCodeQueryService, dataService, $state, dispositioncodedomain, $stateParams, $q, $scope, $location, $timeout, dispositioncodeservice) {
        super(dispositionCodeQueryService, dataService, $state, dispositioncodedomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.dispositionCodeQueryService = dispositionCodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dispositionCodeService = dispositioncodeservice;
        this.domain = dispositioncodedomain;

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.active = true;
        this.domain.usingChildren = false;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "disCode":               this.domain.queryData.disCode,
            "disLongDesc":           this.domain.queryData.disLongDesc,
            "rStatus":               this.domain.active == true ? "A" : "I",
            "businessUnit":          this.userData.businessUnit,
            "mrpDisCode":            this.domain.queryData.mrpDisCode,
            "forceFailChain":        this.domain.queryData.forceFailChain == true ? "T" : this.domain.queryData.forceFailChain == false ? "F" : null,
            "forcePopupComplete":    this.domain.queryData.forcePopupComplete == true ? "T" : this.domain.queryData.forcePopupComplete == false ? "F" : null,
            "promptForConfigUpdate": this.domain.queryData.promptForConfigUpdate == true ? "T" : this.domain.queryData.promptForConfigUpdate == false ? "F" : null,
            "deviceHistoryCheck":    this.domain.queryData.deviceHistoryCheck == true ? "T" : this.domain.queryData.deviceHistoryCheck == false ? "F" : null,
            "useForRework":          this.domain.queryData.useForRework == true ? "T" : this.domain.queryData.useForRework == false ? "F" : null,
            "markNoNaAppr":          this.domain.queryData.markNoNaAppr == true ? "T" : this.domain.queryData.markNoNaAppr == false ? "F" : null,
            "queryLbu":              this.domain.usingChildren
        };
        this.dataService.findDispositionCodeList( params )
            .then( data => {
                $log.info( 'getDispositionCodeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.dispositionCodeList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default DispositionCodeQueryController;
