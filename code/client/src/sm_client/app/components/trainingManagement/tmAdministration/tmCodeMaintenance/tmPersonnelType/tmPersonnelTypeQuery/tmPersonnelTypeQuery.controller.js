// LINT_TAG 1B6BECBEFB93C4D3DAACF1052D85B3606F55E4DD06E39A1C2DEA5F59D8A4D01
'use strict';
import $log from 'hlog';
import TmPersonnelTypeController from '../tmPersonnelType.controller';

class TmPersonnelTypeQueryController extends TmPersonnelTypeController {
    constructor(tmPersonnelTypeQueryService, dataService, $state, tmpersonneltypedomain, $stateParams, $q, $scope, $location, $timeout, tmpersonneltypeservice, messageDialogBoxService) {
        super(tmPersonnelTypeQueryService, dataService, $state, tmpersonneltypedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tmPersonnelTypeQueryService = tmPersonnelTypeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmPersonnelTypeService = tmpersonneltypeservice;
        this.domain = tmpersonneltypedomain;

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
            "personnelType":     this.domain.queryData.personnelType,
            "personnelTypeDesc": this.domain.queryData.personnelTypeDesc,
            "rStatus":           this.domain.active == true ? "A" : "I",
            "businessUnit":      this.userData.businessUnit
        };
        this.dataService.getTmPersonnelTypeList( params )
            .then( data => {
                $log.info( 'getTmPersonnelTypeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.personnelTypeList;
                    for (let item of this.domain.originalGridData) {
                        item.dateRevised = new Date(item.dateRevised);
                    }
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default TmPersonnelTypeQueryController;
