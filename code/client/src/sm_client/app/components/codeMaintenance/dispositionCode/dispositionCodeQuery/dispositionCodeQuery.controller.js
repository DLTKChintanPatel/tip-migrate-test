// LINT_TAG FB8FE4E82648B2D8F419A02398002FBEEB9827FDF60C3EA61CA5E5AD97F78DDD
'use strict';
import $log from 'hlog';
import DispositionCodeController from '../dispositionCode.controller'

class DispositionCodeQueryController extends DispositionCodeController {
    constructor(dispositionCodeQueryService, dataService, $state, dispositioncodedomain, $stateParams, $q, $scope, $location, $timeout, dispositioncodeservice) {
        super(dispositionCodeQueryService, dataService, $state, dispositioncodedomain, $stateParams, $q, $scope)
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

    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData(){
        $log.info( 'queryData' );
        let params = {
            disCode: this.domain.queryData.disCode,
            disLongDesc: this.domain.queryData.disLongDesc,
            rStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            mrpDisCode: this.domain.queryData.mrpDisCode,
            forceFailChain: this.domain.queryData.forceFailChain ? this.domain.queryData.forceFailChain == true ? "T" : "F" : null,
            forcePopupComplete: this.domain.queryData.forcePopupComplete ? this.domain.queryData.forcePopupComplete == true ? "T" : "F" : null,
            promptForConfigUpdate: this.domain.queryData.promptForConfigUpdate ? this.domain.queryData.promptForConfigUpdate == true ? "T" : "F" : null,
            deviceHistoryCheck: this.domain.queryData.deviceHistoryCheck ? this.domain.queryData.deviceHistoryCheck == true ? "T" : "F" : null,
            useForRework: this.domain.queryData.useForRework ? this.domain.queryData.useForRework == true ? "T" : "F" : null,
            markNoNaAppr: this.domain.queryData.markNoNaAppr ? this.domain.queryData.markNoNaAppr == true ? "T" : "F" : null,
        };
        this.dataService.findDispositionCodeList( params )
            .then( data => {
                $log.info( 'getDispositionCodeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS",data.data.message);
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
