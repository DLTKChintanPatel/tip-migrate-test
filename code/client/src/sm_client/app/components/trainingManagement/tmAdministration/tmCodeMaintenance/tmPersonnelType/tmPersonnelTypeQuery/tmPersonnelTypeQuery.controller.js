// LINT_TAG 3FBBFCB98E2D0E0C40B68CA8AF03577B95FB31012BB36A59A1B3F262F88EF696
'use strict';
import $log from 'hlog';
import TmPersonnelTypeController from '../tmPersonnelType.controller'

class TmPersonnelTypeQueryController extends TmPersonnelTypeController {
    constructor(tmPersonnelTypeQueryService, dataService, $state, tmpersonneltypedomain, $stateParams, $q, $scope, $location, $timeout, tmpersonneltypeservice) {
        super(tmPersonnelTypeQueryService, dataService, $state, tmpersonneltypedomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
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

    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData(){
        $log.info( 'queryData' );
        let params = {
            personnelType: this.domain.queryData.personnelType,
            personnelTypeDesc: this.domain.queryData.personnelTypeDesc,
            rStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit
        };
        this.dataService.getTmPersonnelTypeList( params )
            .then( data => {
                $log.info( 'getTmPersonnelTypeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS",data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.personnelTypeList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
  
}

export default TmPersonnelTypeQueryController;
