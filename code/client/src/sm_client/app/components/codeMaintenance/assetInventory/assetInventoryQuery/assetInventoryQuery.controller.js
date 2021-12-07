// LINT_TAG D0CC2C5788AC84E93852B912135324D4B8AACDDE4EB8290B699656CF4B3DA2CC
'use strict';
import $log from 'hlog';
import AssetInventoryController from '../assetInventory.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openStockRoomLocFindForm } from '../../../common/stockRoomLocFindForm/stockRoomLocFindForm.controller';
import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';

class AssetInventoryQueryController extends AssetInventoryController {
    constructor(assetInventoryQueryService, dataService, $state, assetinventorydomain, $stateParams, $q, $scope, $location, $timeout, assetinventoryservice) {
        super(assetInventoryQueryService, dataService, $state, assetinventorydomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetinventoryQueryService = assetInventoryQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetInventoryService = assetinventoryservice;
        this.domain.queryData.supplierList = [];
        if (this.userData.suppliers) {
            for (var i = 0; i < this.userData.suppliers.length; i++) {
                this.domain.queryData.supplierList.push(this.userData.suppliers[i]);
            }
        }
        $scope.$emit('AssetStateChange', $state.current.name);
        this.domain = assetinventorydomain;
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        $scope.$on( 'RECORD_CHANGED', function ( ) {
            $log.info( 'recordChanged' );
        } );
    }
    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            "toolOptions": "E",
        };
    }

    queryData() {
        $log.info( 'queryData' );
        if (this.domain.queryData.supplier) {
            this.dataService.addMRUEntry('supplierMRU', this.domain.queryData.supplier);
        }
        let dateOfInventory = this.dateToFrmtDate(this.domain.queryData.dateOfInventory);
        let dateOfInventoryTo = this.dateToFrmtDate(this.domain.queryData.dateOfInventoryTo);
        let params = {
            "itemNumber":        this.domain.queryData.itemNumber,
            "outEmployee":       this.domain.queryData.outEmployee,
            "supplier":          this.domain.queryData.supplier,
            "siteCode":          this.domain.queryData.siteCode,
            "stockRoomLocation": this.domain.queryData.stockRoomLocation,
            "dateOfInventory":   dateOfInventory,
            "dateOfInventoryTo": dateOfInventoryTo,
            "businessUnit":      this.userData.businessUnit,
            "toolOptions":       this.domain.queryData.toolOptions,
            "stockRoom":         this.userData.gtData.stockRoom,
            "gtype":             this.userData.gtData.gtype,
        };
        this.dataService.listAssetInventory( params )
            .then( data => {
                $log.info( 'listAssetInventory: ', data );
                let message = data.data.message;
                if (message && data.data.messageType != "INFO") {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element('#warningMesslistAssetInventoryQuery').modal('show');
                } else {
                    if (message) {
                        this.showInfoTypeWarningMessage(message);
                    }
                    this.domain.originalGridData = data.data.inventoryList;
                    for (let item of this.domain.originalGridData) {
                        item.invDate = this.frmtDateToDate(item.invDate);
                        item.invRefDocDate = this.frmtDateToDate(item.invRefDocDate);
                    }
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listAssetInventory( params ) {
        return this.dataService.listAssetInventory(params).then(result => result.data);
    }

    openLoginIdFind() {
        if (this.domain.queryData.toolOptions == "E") {
            angular.element('#loginIdQuery').modal('show');
            openLoginIdFindForm(this);
        }
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        if (rows.length > 0) {
            this.domain.queryData.outEmployee = rows[0].loginId;
        }
    }

    openStockRoomLocFind () {
        if (this.domain.queryData.toolOptions == "N") {
            angular.element('#stockRoomFamilyQuery').modal('show');
            openStockRoomLocFindForm(this);
        }
    }

    stockRoomLocFindFormGridClickOK (rows) {
        angular.element('#stockRoomFamilyQuery').modal('hide');
        if (rows && rows.length > 0) {
            this.domain.queryData.stockRoomLocation = rows[0].location;
        }
    }

    openAssetNumberFind() {
        angular.element('#assetNumberQuery').modal('show');
        let gtData = {
            "gtype":         this.userData.gtData.gtype,
            "stockRoom":     this.userData.gtData.stockRoom,
            "stockRoomList": this.userData.gtData.stockRoomList,
            "calStandard":   true,
            "readOnly":      true
        };
        openAssetNumberFindForm(this, false, gtData, null);
    }

    assetNumberFindFormGridClickOK(dataList) {
        angular.element('#assetNumberQuery').modal('hide');
        if (dataList.length > 0) {
            this.domain.queryData.itemNumber = dataList[0].toolNum;
        }
    }

    openSupplierFind() {
        if (this.domain.queryData.toolOptions == "S") {
            angular.element('#supplierQuery').modal('show');
            openSupplierFindForm(this);
        }
    }

    supplierFindFormGridClickOK(supplierRowData) {
        angular.element('#assetNumberQuery').modal('hide');
        this.domain.queryData.supplier = supplierRowData.supplierNumber;
    }

    validateSupplierAndGetSiteCodes() {
        //Some how siteCode was getting cleared on this server request
        let siteCode = this.domain.queryData.siteCode;
        if (this.domain.queryData.supplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.queryData.supplier
            };
            this.dataService.getSupplierName(params).then(data=>{
                data = data.data;
                this.domain.queryData.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                this.domain.queryData.siteCode = siteCode;
                this.domain.queryData.siteCode.sort();
            });
        } else {
            this.domain.queryData.siteCodeList = [];
        }
    }
}

export default AssetInventoryQueryController;
