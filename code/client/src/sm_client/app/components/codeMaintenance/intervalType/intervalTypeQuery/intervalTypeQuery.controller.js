// LINT_TAG E44A65641592ABEF8F13AF03295DC16308A32ADC6616F788C88F40E01E908D91
'use strict';
import $log from 'hlog';
import IntervalTypeController from '../intervalType.controller';

class IntervalTypeQueryController extends IntervalTypeController {
    constructor(intervalTypeQueryService, dataService, $state, intervaltypedomain, $stateParams, $q, $scope, messageDialogBoxService, $location, $timeout, intervaltypeservice) {
        super(intervalTypeQueryService, dataService, $state, intervaltypedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.messageDialogBoxService = messageDialogBoxService;
        this.fromState = $stateParams.fromState;
        this.intervalTypeQueryService = intervalTypeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.intervalTypeService = intervaltypeservice;
        this.domain = intervaltypedomain;
        $scope.$on( 'RECORD_CHANGED', function ( ) {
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
            "intervalType":             this.domain.queryData.intervalType,
            "intervalDesc":             this.domain.queryData.intervalDesc,
            "status":                   this.domain.active == true ? "A" : "I",
            "businessUnit":             this.userData.businessUnit,
            "alwInterQtyCheckInUpdate": this.domain.queryData.alwInterQtyCheckInUpdate == true ? 'T' : this.domain.queryData.alwInterQtyCheckInUpdate == false ? 'F' : null,
            "alwInterQtyPmUpdate":      this.domain.queryData.alwInterQtyPmUpdate == true ? 'T' : this.domain.queryData.alwInterQtyPmUpdate == false ? 'F' : null,
            "queryLbu":                 this.domain.usingChildren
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
                    this.domain.gridSettings = {};
                    this.domain.createMapSource();
                    this.navToListTab();
                }
            } );
    }
    listIntervalType( params ) {
        return this.dataService.listIntervalType(params).then(result => result.data);
    }
}
export default IntervalTypeQueryController;
