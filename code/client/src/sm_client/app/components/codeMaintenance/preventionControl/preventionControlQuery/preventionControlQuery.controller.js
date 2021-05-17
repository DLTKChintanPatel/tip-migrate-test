// LINT_TAG 5CFD2617639D151E7D40F109AABE7C90052E69A344289E76A05AAF1E3091940
'use strict';
import $log from 'hlog';
import PreventionControlController from '../preventionControl.controller';

class PreventionControlQueryController extends PreventionControlController {
    constructor(preventionControlQueryService, dataService, $state, preventioncontroldomain, $stateParams, $q, $scope, $location, $timeout, preventioncontrolservice, messageDialogBoxService) {
        super(preventionControlQueryService, dataService, $state, preventioncontroldomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.preventionControlQueryService = preventionControlQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.preventionControlService = preventioncontrolservice;
        this.domain = preventioncontroldomain;

        let self = this;

        //        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
        //        } );
    }

    clearQuery() {
        this.domain.queryData = [];
    }

    queryData() {
        let params = {
            "preventionControl": this.domain.queryData.preventionControl,
            "rStatus":           this.domain.active == true ? "A" : "I",
            "businessUnit":      this.userData.businessUnit
        };
        this.dataService.getPreventionControlList( params )
            .then( data => {
                $log.info( 'preventionControlList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.binRecordList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default PreventionControlQueryController;
