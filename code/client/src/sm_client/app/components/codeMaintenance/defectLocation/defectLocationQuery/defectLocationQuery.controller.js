// LINT_TAG 27CDE7DFEC9ABA522E577C8A12FEEEBBE6DE33B76DD8A9A54174882B1D797BEB
'use strict';
import $log from 'hlog';
import DefectLocationController from '../defectLocation.controller';

class DefectLocationQueryController extends DefectLocationController {
    constructor(defectLocationQueryService, dataService, $state, defectlocationdomain, $stateParams, $q, $scope, $location, $timeout, defectlocationservice, messageDialogBoxService) {
        super(defectLocationQueryService, dataService, $state, defectlocationdomain, $stateParams, $q, $scope, messageDialogBoxService);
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

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.active = true;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "rStatus":        this.domain.active == true ? "A" : "I",
            "businessUnit":   this.userData.businessUnit,
            "defectLocation": {
                "appliesToCa":    this.domain.queryData.appliesToCa == true ? "T" : this.domain.queryData.appliesToCa == false ? "F" : null,
                "appliesToIp":    this.domain.queryData.appliesToIp == true ? "T" : this.domain.queryData.appliesToIp == false ? "F" : null,
                "appliesToNc":    this.domain.queryData.appliesToNc == true ? "T" : this.domain.queryData.appliesToNc == false ? "F" : null,
                "appliesToRi":    this.domain.queryData.appliesToRi == true ? "T" : this.domain.queryData.appliesToRi == false ? "F" : null,
                "appliesToSfe":   this.domain.queryData.appliesToSfe == true ? "T" : this.domain.queryData.appliesToSfe == false ? "F" : null,
                "defectLocation": this.domain.queryData.defectLocation,
                "defectLocDesc":  this.domain.queryData.defectLocDesc,
            }
        };
        this.dataService.getDefectLocationList( params )
            .then( data => {
                $log.info( 'getDefectLocationList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.defectRecordList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}

export default DefectLocationQueryController;
