// LINT_TAG B351B496A137A39EFADEA5A41DE442862C04933CF218773C78887B492325FCBF
'use strict';
import $log from 'hlog';
import IntervalTypeController from '../intervalType.controller'

class IntervalTypeQueryController extends IntervalTypeController {
    constructor(intervalTypeQueryService, dataService, $state, intervaltypedomain, $stateParams, $q, $scope, $location, $timeout, intervaltypeservice) {
        super(intervalTypeQueryService, dataService, $state, intervaltypedomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.intervalTypeQueryService = intervalTypeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.intervalTypeService = intervaltypeservice;
        this.domain = intervaltypedomain;
        $scope.$on( 'RECORD_CHANGED', function ( ) {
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
            intervalType: this.domain.queryData.intervalType,
            intervalDesc: this.domain.queryData.intervalDesc,
            status: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            alwInterQtyCheckInUpdate : this.convertCheckbox(this.domain.queryData.alwInterQtyCheckInUpdate),
            alwInterQtyPmUpdate : this.convertCheckbox(this.domain.queryData.alwInterQtyPmUpdate)
           
        };
        this.listIntervalType( params )
            .then( data => {
                $log.info( 'listIntervalType: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessIntervalTypeQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtIntervalList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listIntervalType( params ) {
        return this.dataService.listIntervalType(params).then(result => result.data);
    }
}

export default IntervalTypeQueryController;
