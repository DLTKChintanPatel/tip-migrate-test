// LINT_TAG 2C5D8CC9E73271FED8E227AB752BBC75E4E3D5F3F8B3D814B35BA83EE646AE69
'use strict';
import $log from 'hlog';
import IpCommodityToCommonRelationController from '../ipCommodityToCommonRelation.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';
import { openCommodityFindForm } from '../../common/commodityFindForm/commodityFindForm.controller';

class CommodityToCommonQueryController extends IpCommodityToCommonRelationController {
    constructor(commodityToCommonQueryService, dataService, $state, ipcommoditytocommonrelationdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('commodityToCommonQuery', dataService, ipcommoditytocommonrelationdomain, commodityToCommonQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.commodityToCommonQueryService = commodityToCommonQueryService;
        this.domain = ipcommoditytocommonrelationdomain;
        this.warningMessage = "";
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.operationCode = "";
        this.operationDesc = "";
        //this.initializeVariables();
        this.vari = this.dataService.returnLanguage();
        let self1 = this;
        this.commodityCodeMRUValues = this.dataService.getMRUList("commodityCodeMRU");
        $scope.$on( 'tip:logout', () => {
            $log.info( "specificCriteriaDetail tip:logout" );
            self1.removeOrAddListeners( false );
            var doLogout = self1.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self1.logout( true );
            } else {
                self1.springlogout();
            }
        } );

        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self1.vari = self1.dataService.returnLanguage();
        });
    }

    // intializeVariables(){

    // }
    performQuery() {
        if (this.domain.queryObj.commodityCode) {
            this.dataService.addMRUEntry('commodityCodeMRU', this.domain.queryObj.commodityCode);
        }
        let params = {
            "commodityCode":          this.domain.queryObj.commodityCode ? this.domain.queryObj.commodityCode.toUpperCase() : "",
            "description":            this.domain.queryObj.description,
            "businessUnit":           this.userData.businessUnit,
            "parentBusinessUnit":     this.userData.masterBusinessUnit,
            "allowQueryLbuCodeMaint": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint
        };
        this.commodityToCommonQueryService.getCommodityList(params).then(data =>{
            $log.info( "performQuery", data );
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#commodityToCommonQueryWarningModal").modal("show");
            } else {
                if (data.commodityCodeList) {
                    this.domain.commodityCodeGridData = data.commodityCodeList;
                } else {
                    this.domain.commodityCodeGridData = [];
                }
                this.domain.newQueryExecuted = true;
                this.domain.currentSelectedCommodityRecord = null;
                this.domain.currentCommodityRecordIndex = 0;
                this.$state.go("app.ipcommoditytocommonrelation.commoditytocommonlist");
            }
        });
    }

    clear() {
        this.domain.queryObj.commodityCode = "";
        this.domain.queryObj.description = "";
    }

    insertCommodityCode() {
        angular.element('#commodityQuery').modal('show');
        openCommodityFindForm(this);
    }

    commodityFindFormGridClickOK(selectedRows) {
        angular.element('#commodityQuery').modal('hide');
        this.domain.queryObj.commodityCode = selectedRows[0].commRefNum;
    }
}

export default CommodityToCommonQueryController;
