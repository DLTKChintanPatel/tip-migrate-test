// LINT_TAG AEFAFB285967F8DB865337C6B7C3D20E5206F8A5337B3913F6832662C34031C5
'use strict';
import StockRoomLocationController from '../stockRoomLocation.controller'
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';

class StockRoomLocationFormViewController extends StockRoomLocationController {
    constructor(stockRoomLocationFormViewService, dataService, $state, stockroomlocationdomain, $stateParams, $q, $scope, $location, $timeout, stockroomlocationservice) {
        super(stockRoomLocationFormViewService, dataService, $state, stockroomlocationdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.stockRoomLocationFormViewService = stockRoomLocationFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.stockRoomLocationService = stockroomlocationservice;
        this.domain = stockroomlocationdomain;
        this.warningMessOkClickAction = null;
        this.flag = '';
        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if(this.domain.recordEdited){
            debugger;
            this.record = {
                businessUnit: this.domain.queryData.businessUnit,
                location : this.domain.queryData.location,
                locationDesc : this.domain.queryData.locationDesc,
                stockRoom : this.domain.queryData.stockRoom,
                gtype : this.domain.queryData.gtype,
                
            }
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if(self.record.location && self.record.location != ""){
                self.saveData(self.record);
            }else{
                self.warningMessage = self.vari[0].ENTER_FACTORY_CODE;
                this.warningMessOkClickAction = () => {
                    setTimeout(() => { $('#stockRoomLocation').focus(); }, 500);
                }
                angular.element('#warningMessStockRoomLocationFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                businessUnit: self.userData.businessUnit,
            }
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessStockRoomLocationFormView').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
        this.activate();
    }

    activate() {
        this.getStockRoomList();
    }

    getStockRoomList() {
        let request = {
            "businessUnit": this.userData.businessUnit
        };
       return this.dataService.listStockRoom(request)
            .then(data => {
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                } else {
                    this.gtStockRoomList = data.data.gtStockRoomList;
                }
            });
    }

    // stockTypeModified(room) {
    //        let index  = this.gtStockRoomList.indexOf(room);
    //        console.log(index);
    // }

    // StockRoomModified(ncType) {
    //     this.selectedNcType = this.gtStockRoomList.find(t => t.stockRoom === stockRoom);
    //     this.queryData.typeDesc = this.selectedNcType.typeDesc;
    // }

    warningMessOkClick() {
        let action = this.warningMessOkClickAction;
        this.warningMessOkClickAction = null;
        if(action) {
            action();
        }
    }

    openLoginIdFindForm(from) {
        this.flag = from;
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(rowData) {
        angular.element('#loginIdQuery').modal('hide');
        if (this.flag === "primary") {
            this.record.primaryGtLocationContact = rowData[0].loginId;
        } else if (this.flag === "second") {
            this.record.secondaryGtLocationContact = rowData[0].loginId;
        } else if (this.flag === "alternate") {
            this.record.alternateGtLocationContact = rowData[0].loginId;
        }
    }
}

export default StockRoomLocationFormViewController;
