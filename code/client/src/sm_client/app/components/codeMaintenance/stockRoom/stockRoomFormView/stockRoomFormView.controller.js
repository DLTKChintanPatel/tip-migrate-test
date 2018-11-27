// LINT_TAG E6E60ABE18A40DF900B65E4CB22B3C13312C9C218C8713ECE3496F06C929A78B
'use strict';
import StockRoomController from '../stockRoom.controller'

class StockRoomFormViewController extends StockRoomController {
    constructor(stockRoomFormViewService, dataService, $state, stockroomdomain, $stateParams, $q, $scope, $location, $timeout, stockroomservice) {
        super(stockRoomFormViewService, dataService, $state, stockroomdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.stockRoomFormViewService = stockRoomFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.stockRoomService = stockroomservice;
        this.domain = stockroomdomain;
        this.warningMessOkClickAction = null;

        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if(this.domain.recordEdited){
            this.record = {
                businessUnit: this.userData.businessUnit,
                appliesToAm: 'T',
                appliesToIp: 'T',
                appliesToRi: 'T',
                appliesToNc: 'T',
                appliesToCa: 'T',
                appliesToDm: 'T'
            }
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if(self.record.stockRoom && self.record.stockRoom != ""){
                self.saveData(self.record);
            }else{
                self.warningMessage = self.vari[0].ENTER_FACTORY_CODE;
                this.warningMessOkClickAction = () => {
                    setTimeout(() => { $('#stockRoom').focus(); }, 500);
                }
                angular.element('#warningMessStockRoomFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                businessUnit: self.userData.businessUnit,
                appliesToAm: 'T',
                appliesToIp: 'T',
                appliesToRi: 'T',
                appliesToNc: 'T',
                appliesToCa: 'T',
                appliesToDm: 'T'
            }
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessStockRoomFormView').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    warningMessOkClick() {
        let action = this.warningMessOkClickAction;
        this.warningMessOkClickAction = null;
        if(action) {
            action();
        }
    }
}

export default StockRoomFormViewController;
