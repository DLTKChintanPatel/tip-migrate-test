// LINT_TAG EE1166A132EE3FDEEB517553B48C64474370F31438716E61C24BD00F068BAEB0
'use strict';
import $log from 'hlog';
import DefectLocationController from '../defectLocation.controller'

class DefectLocationQueryController extends DefectLocationController {
    constructor(defectLocationQueryService, dataService, $state, defectlocationdomain, $stateParams, $q, $scope, $location, $timeout, defectlocationservice) {
        super(defectLocationQueryService, dataService, $state, defectlocationdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.defectLocationQueryService = defectLocationQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.defectLocationService = defectlocationservice;
        this.domain = defectlocationdomain;     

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
            rStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            defectLocation: {
                appliesToCa: this.domain.queryData.appliesToCa ? this.domain.queryData.appliesToCa == true ? "T" : "F" : null,
                appliesToIp: this.domain.queryData.appliesToIp ? this.domain.queryData.appliesToIp == true ? "T" : "F" : null,
                appliesToNc: this.domain.queryData.appliesToNc ? this.domain.queryData.appliesToNc == true ? "T" : "F" : null,
                appliesToRi: this.domain.queryData.appliesToRi ? this.domain.queryData.appliesToRi == true ? "T" : "F" : null,
                appliesToSfe: this.domain.queryData.appliesToSfe ? this.domain.queryData.appliesToSfe == true ? "T" : "F" : null,
                defectLocation: this.domain.queryData.defectLocation,
                defectLocDesc: this.domain.queryData.defectLocDesc,
            }
        };
        this.dataService.getDefectLocationList( params )
            .then( data => {
                $log.info( 'getDefectLocationList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS",data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.defectRecordList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
  
}

export default DefectLocationQueryController;
