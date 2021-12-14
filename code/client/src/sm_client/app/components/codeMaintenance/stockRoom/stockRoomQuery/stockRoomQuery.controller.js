// LINT_TAG 328029226399E066B24EC5723DB371DDDC9E841CCFEE70C2974DF64C5D2B3B57
'use strict';
import $log from 'hlog';
import StockRoomController from '../stockRoom.controller';

class StockRoomQueryController extends StockRoomController {
    constructor(stockRoomQueryService, dataService, $state, stockroomdomain, $stateParams, $q, $scope, $location, $timeout, stockroomservice) {
        super(stockRoomQueryService, dataService, $state, stockroomdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.stockRoomQueryService = stockRoomQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.stockRoomService = stockroomservice;
        this.domain = stockroomdomain;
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
            "stockRoom":     this.domain.queryData.stockRoom,
            "stockRoomDesc": this.domain.queryData.stockRoomDesc,
            "status":        this.domain.active == true ? "A" : "I",
            "businessUnit":  this.userData.businessUnit,
            "queryLbu":      this.domain.usingChildren
        };
        this.listStockRoom( params )
            .then( data => {
                $log.info( 'listStockRoom: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessStockRoomQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtStockRoomList;
                    this.domain.gridSettings = {};
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
    listStockRoom( params ) {
        return this.dataService.listStockRoom(params).then(result => result.data);
    }
}

export default StockRoomQueryController;
