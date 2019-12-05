// LINT_TAG 440CFC6D7FEE5DC4910B3ED1EDDFDE4E1CF316FB28F4FD7F1A913FF3F1866833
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
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default TmPersonnelTypeQueryController;
