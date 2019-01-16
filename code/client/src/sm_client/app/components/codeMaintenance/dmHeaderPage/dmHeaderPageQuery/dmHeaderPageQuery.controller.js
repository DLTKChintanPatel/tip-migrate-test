// LINT_TAG 712FABB1E9D268B7A101B38428938A3AF9693C7062CA9544F0BD7A344139838A
'use strict';
import $log from 'hlog';
import DmHeaderPageController from '../dmHeaderPage.controller'

class DmHeaderPageQueryController extends DmHeaderPageController {
    constructor(dmHeaderPageQueryService, dataService, $state, dmheaderpagedomain, $stateParams, $q, $scope, $location, $timeout, dmheaderpageservice) {
        super(dmHeaderPageQueryService, dataService, $state, dmheaderpagedomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.dmHeaderPageQueryService = dmHeaderPageQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dmHeaderPageService = dmheaderpageservice;
        this.domain = dmheaderpagedomain;     

        let self = this;
        if(this.domain.currentSelectedRecord)
        {
            this.domain.queryData=this.domain.currentSelectedRecord;
            //this.domain.newRecord == true;
            this.domain.newRecord=true;
            this.domain.saveDataDisable=false;
        }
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
            forceFailChain: this.domain.queryData.forceFailChain == true ? "T" : this.domain.queryData.forceFailChain == false ? "F" : null,
            forcePopupComplete: this.domain.queryData.forcePopupComplete == true ? "T" : this.domain.queryData.forcePopupComplete == false ? "F" : null,
            promptForConfigUpdate: this.domain.queryData.promptForConfigUpdate == true ? "T" : this.domain.queryData.promptForConfigUpdate == false ? "F" : null,
            deviceHistoryCheck: this.domain.queryData.deviceHistoryCheck == true ? "T" : this.domain.queryData.deviceHistoryCheck == false ? "F" : null,
            useForRework: this.domain.queryData.useForRework == true ? "T" : this.domain.queryData.useForRework == false ? "F" : null,
            markNoNaAppr: this.domain.queryData.markNoNaAppr == true ? "T" : this.domain.queryData.markNoNaAppr == false ? "F" : null,
        };
        this.dataService.findDmHeaderPageList( params )
            .then( data => {
                $log.info( 'getDmHeaderPageList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS",data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.dmHeaderPageList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
  
}

export default DmHeaderPageQueryController;
