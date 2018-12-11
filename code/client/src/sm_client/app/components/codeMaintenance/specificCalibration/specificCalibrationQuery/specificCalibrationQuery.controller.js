'use strict';
import $log from 'hlog';
<<<<<<< HEAD
import IpCommodityToCommonRelationController from '../ipCommodityToCommonRelation.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';


class CommodityToCommonQueryController extends IpCommodityToCommonRelationController {
    constructor(commodityToCommonQueryService, dataService, $state, ipcommoditytocommonrelationdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('commodityToCommonQuery', dataService, ipcommoditytocommonrelationdomain,commodityToCommonQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.commodityToCommonQueryService = commodityToCommonQueryService;
        this.domain = ipcommoditytocommonrelationdomain;
=======
import SpecificCalibrationController from '../specificCalibration.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../../grid/grid.controller';


class SpecificCalibrationQueryController extends SpecificCalibrationController {
    constructor(specificCalibrationQueryService, dataService, $state, specificcalibrationdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('specificCalibrationQuery', dataService, specificcalibrationdomain,specificCalibrationQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.specificCalibrationQueryService = specificCalibrationQueryService;
        this.domain = specificcalibrationdomain;
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1
        this.warningMessage = "";
        if($stateParams && $stateParams.accessType){
            this.domain.accessType = $stateParams.accessType
        }
        this.operationCode = "";
        this.operationDesc = "";
        //this.initializeVariables();
        this.vari = this.dataService.returnLanguage();
        let self1= this;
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
    performQuery(){
        let params={
            commodityCode: this.domain.queryObj.commodityCode ? this.domain.queryObj.commodityCode.toUpperCase(): "",
            description: this.domain.queryObj.description,
            businessUnit: this.userData.businessUnit,
            parentBusinessUnit: this.userData.masterBusinessUnit,
            allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint
        }
<<<<<<< HEAD
        this.commodityToCommonQueryService.getCommodityList(params).then(data =>{
            $log.info( "performQuery", data );
            if(data.message){
                this.warningMessage = data.message;
                angular.element("#commodityToCommonQueryWarningModal").modal("show");
=======
        this.specificCalibrationQueryService.getCommodityList(params).then(data =>{
            $log.info( "performQuery", data );
            if(data.message){
                this.warningMessage = data.message;
                angular.element("#specificCalibrationQueryWarningModal").modal("show");
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1
            }
            else{
                if(data.commodityCodeList){
                    this.domain.commodityCodeGridData = data.commodityCodeList;
                }
                else{
                    this.domain.commodityCodeGridData = [];
                }   
                this.domain.newQueryExecuted = true
                this.domain.currentSelectedCommodityRecord = null;
<<<<<<< HEAD
                this.$state.go("app.ipcommoditytocommonrelation.commoditytocommonlist");
=======
                this.$state.go("app.specificcalibration.specificcalibrationlist");
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1
            }
        });
    }

    clear(){
        this.domain.queryObj.commodityCode = "";
        this.domain.queryObj.description = "";
    }
}

<<<<<<< HEAD
export default CommodityToCommonQueryController;
=======
export default SpecificCalibrationQueryController;
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1
