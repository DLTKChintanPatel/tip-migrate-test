// LINT_TAG 4E7F94CEB313E39AC4B45AD5E2B8D3BDC4641D19C457880499BAB3E40327BB5F
'use strict';
import $log from 'hlog';
import StockRoomLocationController from '../stockRoomLocation.controller'

class StockRoomLocationQueryController extends StockRoomLocationController {
    constructor(stockRoomLocationQueryService, dataService, $state, stockroomlocationdomain, $stateParams, $q, $scope, $location, $timeout, stockroomlocationservice) {
        super(stockRoomLocationQueryService, dataService, $state, stockroomlocationdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.stockRoomLocationQueryService = stockRoomLocationQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.stockRoomLocationService = stockroomlocationservice;
        this.domain = stockroomlocationdomain;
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
        this.listStockRoomLocation( params )
            .then( data => {
                $log.info( 'listStockRoomLocation: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistStockRoomLocationQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gStockRoomLocationList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listStockRoomLocation( params ) {
        return this.dataService.listStockRoomLocation(params).then(result => result.data);
    }
}

export default StockRoomLocationQueryController;
