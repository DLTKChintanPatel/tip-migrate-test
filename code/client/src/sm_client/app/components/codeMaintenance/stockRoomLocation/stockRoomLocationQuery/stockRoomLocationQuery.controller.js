// LINT_TAG 709CD12CE6451AD20E82650F8DF570AD10228BBA59724C97E43A8EB4482CD1AB
'use strict';
import $log from 'hlog';
import StockRoomLocationController from '../stockRoomLocation.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';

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
        this.partNumberMRUValues = this.dataService.getMRUList('partNumberMRU');
        $scope.$on('RECORD_CHANGED', function () {
            $log.info('recordChanged');
        });
        this.flag = false;
    }

    clearQuery() {
        $log.info('clearQuery');
        this.domain.queryData = [];
        this.queryData = [];
    }

    queryData() {
        $log.info('queryData');
        let params = {
            "location":     this.domain.queryData.location,
            "locationDesc": this.domain.queryData.locationDesc,
            "stockRoom":    this.domain.queryData.stockRoom,
            "gtype":        this.domain.queryData.gtype,
            "status":       this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,

            "primaryGtLocationContact": this.queryData.primaryGtLocationContact ? this.queryData.primaryGtLocationContact : null,

            "secondaryGtLocationContact": this.queryData.secondaryGtLocationContact ? this.queryData.secondaryGtLocationContact : null,

            "alternateGtLocationContact": this.queryData.alternateGtLocationContact ? this.queryData.alternateGtLocationContact : null,
        };
        this.listStockRoomLocation(params)
            .then(data => {
                $log.info('listStockRoomLocation: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistStockRoomLocationQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtLocationList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            });
    }
    openLoginIdFindForm() {
        this.flag = false;this.flag1 = false;this.flag2 = false;
        angular.element('#loginIdQuery').modal('show');

        if (this.queryData.primaryGtLocationContact != undefined)
            this.flag = true;
        else
            this.flag = true;this.flag2 = false;this.flag1 = false;
        openLoginIdFindForm(this);
    }
    openLoginIdFindForm1() {
        this.flag = false;this.flag1 = false;this.flag2 = false;
        angular.element('#loginIdQuery').modal('show');
        if (this.queryData.secondaryGtLocationContact != undefined)
            this.flag1 = true;
        else
            this.flag = false;this.flag2 = false;this.flag1 = true;
        openLoginIdFindForm1(this);
    }
    openLoginIdFindForm2() {
        this.flag = false;this.flag1 = false;this.flag2 = false;
        angular.element('#loginIdQuery').modal('show');
        if (this.queryData.alternateGtLocationContact != undefined)
            this.flag2 = true;
        else
            this.flag = false;
        this.flag1 = false;
        this.flag2 = true;
        openLoginIdFindForm2(this);
    }
    loginIdFindFormGridClickOK(rowData) {
        angular.element('#loginIdQuery').modal('hide');
        if (this.queryData.primaryGtLocationContact == '' || (this.queryData.primaryGtLocationContact == undefined && this.flag == true))
            this.queryData.primaryGtLocationContact = rowData[0].loginId;
        else if (this.queryData.primaryGtLocationContact != undefined && this.flag == true)
            this.queryData.primaryGtLocationContact = rowData[0].loginId;
        else if (this.queryData.secondaryGtLocationContact == '' || (this.queryData.secondaryGtLocationContact == undefined && this.flag1 == true))
            this.queryData.secondaryGtLocationContact = rowData[0].loginId;
        else if (this.queryData.secondaryGtLocationContact != undefined && this.flag1 == true)
            this.queryData.secondaryGtLocationContact = rowData[0].loginId;
        else if (this.queryData.alternateGtLocationContact == '' || (this.queryData.alternateGtLocationContact == undefined && this.flag2 == true))
            this.queryData.alternateGtLocationContact = rowData[0].loginId;
        else if (this.queryData.alternateGtLocationContact != undefined && this.flag2 == true)
            this.queryData.alternateGtLocationContact = rowData[0].loginId;
    }
    // loginIdFindFormGridClickOK1(rowData1){
    //     angular.element('#loginIdQuery').modal('hide');
    //     this.queryData.secondaryGtLocationContact = rowData1[0].loginId;
    // }
    // loginIdFindFormGridClickOK2(rowData2){
    //     angular.element('#loginIdQuery').modal('hide');
    //     this.queryData.alternateGtLocationContact = rowData2[0].loginId;
    // }

    listStockRoomLocation(params) {
        return this.dataService.listStockRoomLocation(params).then(result => result.data);
    }
}

export default StockRoomLocationQueryController;
