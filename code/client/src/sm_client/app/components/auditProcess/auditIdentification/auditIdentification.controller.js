'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';
import GridController from '../../grid/grid.controller';

class AuditIdentificationController extends AuditProcessController {
    constructor(auditIdentificationService, dataService, $state, $stateParams, $q, $scope) {
        super('auditIdentification', dataService, $state, $stateParams, $q, $scope);
        
        $("#auditList").removeClass("active");
        $("#auditIdentification").addClass("active");
        $("#auditResults").removeClass("active");
        this.auditParams = $state.params.auditDTO;
        console.log('toStateData', this.auditParams);
        this.auditIdentificationData = "";
        this.auditIdentificationService = auditIdentificationService;
        this.loadAuditIdentificationData(this.auditParams);
        this.setProcessCodeListGridAndData();
        this.setCommodityCodeListGridAndData();
        this.setPartGroupListGridAndData();
        this.setPartNumberListGridAndData();
        
    }

    loadAuditIdentificationData(auditParams) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "amSn" : auditParams.amSn,
            "auditTypeRev" : auditParams.auditTypeRev,
            "loginId" : userData.loginId,
            "businessUnit" : auditParams.businessUnit,
            "auditTypeCode" : auditParams.auditType
        }
        this.auditIdentificationService.getAuditIdentificationData(request)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }
                this.auditIdentificationData = data;
                this.processCodeListData = this.auditIdentificationData.amAuditToProcTabDTO;
                this.partGroupListData = this.auditIdentificationData.amAuditToPgrpTabDTO;
                this.commodityCodeListData = this.auditIdentificationData.amAuditToCommCodeTabDTO;
                this.partNumberListData = this.auditIdentificationData.amAuditToPartNumTabDTO;
            });
    }
    setProcessCodeListGridAndData(){
        this.gridContainerForProcessCodeList = 'gridContainer1';
        this.gridConfigForProcessCodeList = new GridController().getGridDefaultConfig();

        this.gridConfigForProcessCodeList['bindingOptions'] = {       //Set uncommon properties in Grid Config
                dataSource: 'vm.results'
        };
        this.gridConfigForProcessCodeList['columns'] = this.auditIdentificationService.getProcessCodeListGridColumns();
    }

    setCommodityCodeListGridAndData(){
        this.gridContainerForCommodityCodeList = 'gridContainer2';
        this.gridConfigForCommodityCodeList = new GridController().getGridDefaultConfig(); 
        this.gridConfigForCommodityCodeList['bindingOptions'] = {       //Set uncommon properties in Grid Config
                dataSource: 'vm.results'
        };
        this.gridConfigForCommodityCodeList['columns'] = this.auditIdentificationService.getCommodityCodeListGridColumns();
    }

    setPartGroupListGridAndData(){
        this.gridContainerForPartGroupList = 'gridContainer3';
        this.gridConfigForPartGroupList = new GridController().getGridDefaultConfig(); 
        this.gridConfigForPartGroupList['bindingOptions'] = {       //Set uncommon properties in Grid Config
                dataSource: 'vm.results'
        };
        this.gridConfigForPartGroupList['columns'] = this.auditIdentificationService.getPartGroupListGridColumns();
    }

    setPartNumberListGridAndData(){
        this.gridContainerForPartNumberList = 'gridContaine4';
        this.gridConfigForPartNumberList = new GridController().getGridDefaultConfig(); 
        this.gridConfigForPartNumberList['bindingOptions'] = {       //Set uncommon properties in Grid Config
                dataSource: 'vm.results'
        };
        this.gridConfigForPartNumberList['columns'] = this.auditIdentificationService.getPartNumberListGridColumns();
    }
}

export default AuditIdentificationController;
