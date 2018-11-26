// LINT_TAG D3C2F98B83D61F344F12D7692E822FFB4712D2FE70828B007DD38F32F39A1B63
'use strict';
import $log from 'hlog';
import IntervalTypeController from '../intervalType.controller'

class IntervalTypeQueryController extends IntervalTypeController {
    constructor(intervalTypeQueryService, dataService, $state, Intervaltypedomain, $stateParams, $q, $scope, $location, $timeout, Intervaltypeservice) {
        super(intervalTypeQueryService, dataService, $state, Intervaltypedomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.intervalTypeQueryService = intervalTypeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.intervalTypeService = Intervaltypeservice;
        this.domain = Intervaltypedomain;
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
            assetCode: this.domain.queryData.assetCode,
            assetDesc: this.domain.queryData.assetDesc,
            RStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            appliesToAm: this.convertCheckbox(this.domain.queryData.appliesToAm),
            appliesToIp: this.convertCheckbox(this.domain.queryData.appliesToIp),
            appliesToRi: this.convertCheckbox(this.domain.queryData.appliesToRi),
            appliesToNc: this.convertCheckbox(this.domain.queryData.appliesToNc),
            appliesToCa: this.convertCheckbox(this.domain.queryData.appliesToCa),
            appliesToDm: this.convertCheckbox(this.domain.queryData.appliesToDm)
        };
        this.listIntervalType( params )
            .then( data => {
                $log.info( 'listIntervalType: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistIntervalTypeQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gIntervalTypeList;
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
