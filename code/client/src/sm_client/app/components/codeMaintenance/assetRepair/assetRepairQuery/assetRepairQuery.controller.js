// LINT_TAG 9E7597AA329EC28FCEE7030EF4ADFB0D8D66F2B3DC54528D1847D1BF5E4EFA1B
'use strict';
import $log from 'hlog';
import AssetRepairController from '../assetRepair.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openWorkOrderFindForm } from '../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openCategoryCodeFindForm } from '../../../common/categoryCodeFindForm/categoryCodeFindForm.controller';
import { openPoNumberFindForm } from '../../../common/poNumberFindForm/poNumberFindForm.controller';
import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';

class AssetRepairQueryController extends AssetRepairController {
    constructor(assetRepairQueryService, dataService, $state, assetrepairdomain, $stateParams, $q, $scope, $location, $timeout, assetrepairservice, messageDialogBoxService) {
        super(assetRepairQueryService, dataService, $state, assetrepairdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetrepairQueryService = assetRepairQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetRepairService = assetrepairservice;
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain = assetrepairdomain;
        this.warningMessOkClickAction = null;
        this.record = [];
        $scope.$on( 'RECORD_CHANGED', function ( ) {
            $log.info( 'recordChanged' );
        } );
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
    }
    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.record = {
            "repairStartDate": null,
            "repairEndDate":   null
        };
    }
    openLoginIdFindForm() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this);
    }
    loginIdFindFormGridClickOK(rowData) {
        angular.element('#loginIdQuery').modal('hide');
        this.record.loginid = rowData[0].loginId;
    }
    openWorkOrderFindForm() {
        angular.element('#WorkOrderFind').modal('show');
        openWorkOrderFindForm(this);
    }
    selectWorkOrderFind(rowData) {
        angular.element('#WorkOrderFind').modal('hide');
        this.record.workOrder = rowData.workOrder;
    }
    openCategoryCodeFindForm() {
        angular.element('#categoryCodeQuery').modal('show');
        openCategoryCodeFindForm(this, false, "CA");
    }
    categoryCodeFindFormGridClickOK(rowData) {
        angular.element('#caCategoryQuery').modal('hide');
        this.record.categoryCode = rowData.category;
    }

    openPoNumberFindForm() {
        angular.element('#poNumberQuery').modal('show');
        openPoNumberFindForm(this);
    }

    poNumberFindFormGridClickOK(rows) {
        angular.element('#poNumberQuery').modal('hide');
        this.record.poNumber = rows[0].poNumber;
    }

    openToolNumberFindForm() {
        angular.element('#assetNumberQuery').modal('show');
        let gtData = {
            "readOnly":      this.userData.gtData.gtPwadmin.limitRepairToCurrGtype === 'T',
            "gtype":         this.userData.gtData.gtype,
            "stockRoom":     this.userData.gtData.stockRoom,
            "stockRoomList": this.userData.gtData.stockRoomList
        };
        openAssetNumberFindForm(this, false, gtData);
    }

    assetNumberFindFormGridClickOK(rows, multi) {
        angular.element('#assetNumberQuery').modal('hide');
        this.record.toolNum = rows[0].toolNum;
    }

    warningMessOkClick() {
        let action = this.warningMessOkClickAction;
        this.warningMessOkClickAction = null;
        if (action) {
            action();
        }
    }

    validateAssetNumber() {
        if (this.record.toolNum) {
            let params = {
                "toolNum":      this.record.toolNum,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getGTMasterRecord(params).then(result => result.data).then(data => {
                if (data) {
                    if (this.userData.gtData.stockRoomList.findIndex(item => item.gtype == data.gtype && item.stockRoom == data.stockRoom) == -1) {
                        this.warningMessage = this.vari[0].CANNOT_ACCESS_ASSET_TYPE_AND_STOCK_ROOM_COMBINATION;
                        this.warningMessOkClickAction = () => {
                            setTimeout(() => {
                                $('#repairAssetNumber').focus();
                            }, 100);
                        };
                        angular.element('#warningMesslistAssetRepairQuery').modal('show');
                    } else if (this.userData.gtData.gtPwadmin.limitRepairToCurrGtype === 'T' && (data.gtype != this.userData.gtData.gtype || data.stockRoom != this.userData.gtData.stockRoom)) {
                        this.warningMessage = this.vari[0].CANNOT_ACCESS_ASSET_TYPE_AND_STOCK_ROOM_COMBINATION;
                        this.warningMessOkClickAction = () => {
                            setTimeout(() => {
                                $('#repairAssetNumber').focus();
                            }, 100);
                        };
                        angular.element('#warningMesslistAssetRepairQuery').modal('show');
                    }
                } else {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_A_VALID_ASSET_NUMBER;
                    this.warningMessOkClickAction = () => {
                        setTimeout(() => {
                            $('#repairAssetNumber').focus();
                        }, 100);
                    };
                    angular.element('#warningMesslistAssetRepairQuery').modal('show');
                }
            });
        }
    }

    queryData() {
        $log.info( 'queryData' );
        if (this.record.workOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.record.workOrder);
        }
        let repairStartDate = this.dateToFrmtDate(this.record.repairStartDate);
        let repairEndDate = this.dateToFrmtDate(this.record.repairEndDate);
        let params = {
            //toolClass: this.domain.queryData.toolClass,
            //toolClassDesc: this.domain.queryData.toolClassDesc,
            // status: this.domain.active == true ? "A" : "I",
            "toolNum":         this.record.toolNum,
            "workOrder":       this.record.workOrder,
            "repairStartDate": repairStartDate,
            "repairHrs":       this.record.repairHrs,
            "repairEndDate":   repairEndDate,
            "repairCost":      this.record.repairCost,
            "repairCode":      this.record.repairCode,
            "loginid":         this.record.loginid,
            // repairMtsn: this.record.,
            "ncsn":            this.record.ncsn,
            "repairedBy":      this.record.repairedBy,
            //repairSn: this.record.,
            //attachmentGrp: this.record.,
            "gtype":           this.userData.gtData.gtPwadmin.limitRepairToCurrGtype === 'T'
                ? this.userData.gtData.gtype : null,
            "categoryCode":     this.record.categoryCode,
            "purchaseOrder":    this.record.purchaseOrder,
            "replaceByToolNum": this.record.replaceByToolNum,
            //purchaseOrder: this.record.,
            //ncRequired: this.record.,
            //replaceAction: this.record.,
            "RStatus":          this.domain.active == true ? "A" : "I",
            //toolClassDesc: ,
            //categoryCode: ,
            //poNumber:
            "ncRequired":       this.record.ncRequired ==  true ? 'T' : this.record.ncRequired == false ? 'F' : null,
            "replaceAction":    this.record.replaceAction == true ? 'T' : this.record.replaceAction == false ? 'F' : null,
            "businessUnit":     this.userData.businessUnit,
        };
        this.dataService.listAssetRepair( params )
            .then( data => {
                $log.info( 'listAssetRepair: ', data );
                if ( data.data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistAssetRepairQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.data.gtRepairList;
                    this.domain.gridSettings = {};
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listAssetRepair( params ) {
        return this.dataService.listAssetRepair(params).then(result => result.data);
    }
}

export default AssetRepairQueryController;
