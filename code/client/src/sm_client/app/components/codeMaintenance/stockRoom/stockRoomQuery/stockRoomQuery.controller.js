// LINT_TAG FD3F63001F440FCD402C76955EBB376A976C2F89504B034101DFFE48F0861026
'use strict';
import $log from 'hlog';
import StockRoomController from '../stockRoom.controller'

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
        this.listStockRoom( params )
            .then( data => {
                $log.info( 'listStockRoom: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistStockRoomQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gStockRoomList;
                    this.domain.currentRecordIndex = null;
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
