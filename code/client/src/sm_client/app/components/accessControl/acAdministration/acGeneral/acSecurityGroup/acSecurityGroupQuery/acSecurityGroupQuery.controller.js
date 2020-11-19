// LINT_TAG D197306408A6C9D3479C1C0937A1EB5A7E0DEA208FC210D604B043497378D779
'use strict';
//import $log from 'hlog';
import acSecurityGroupController from '../acSecurityGroup.controller';

class acSecurityGroupQueryController extends acSecurityGroupController {
    constructor(acSecurityGroupQueryService, dataService, $state, acsecuritygroupdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('acSecurityGroupQuery', dataService, acsecuritygroupdomain, acSecurityGroupQueryService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = acsecuritygroupdomain;
        this.acSecurityGroupQueryService = acSecurityGroupQueryService;
        this.userData = this.dataService.getUser().getUserData();
        if (!$state.previousState.name.includes("app.accesscontrol.acsecuritygroup")) {
            this.domain.clear();
        }
    }

    clearQuery() {
        this.domain.queryData = {};
    }

    queryData() {
        let params = {
            "securityGroup":               this.domain.queryData.securityGroup,
            "securityDesc":                this.domain.queryData.securityDesc,
            "itarAllowFindPartForm":       this.domain.queryData.itarAllowFindPartForm == true ? "T" : this.domain.queryData.itarAllowFindPartForm == false ? "F" : null,
            "itarAllowFindProcessForm":    this.domain.queryData.itarAllowFindProcessForm == true ? "T" : this.domain.queryData.itarAllowFindProcessForm == false ? "F" : null,
            "allowDashboardConfig":        this.domain.queryData.allowDashboardConfig == true ? "T" : this.domain.queryData.allowDashboardConfig == false ? "F" : null,
            "allowProprietaryAttachments": this.domain.queryData.allowProprietaryAttachments == true ? "T" : this.domain.queryData.allowProprietaryAttachments == false ? "F" : null,
            "allowEnterpriseIdChange":     this.domain.queryData.allowEnterpriseIdChange == true ? "T" : this.domain.queryData.allowEnterpriseIdChange == false ? "F" : null,
            "allowToReprintSerialnum":     this.domain.queryData.allowToReprintSerialnum == true ? "T" : this.domain.queryData.allowToReprintSerialnum == false ? "F" : null,
            "enablePartControl":           this.domain.queryData.enablePartControl == true ? "T" : this.domain.queryData.enablePartControl == false ? "F" : null,
            "allowPartHoldRelease":        this.domain.queryData.allowPartHoldRelease == true ? "T" : this.domain.queryData.allowPartHoldRelease == false ? "F" : null,
            "allowCombAccessToTooltypes":  this.domain.queryData.allowCombAccessToTooltypes == true ? "T" : this.domain.queryData.allowCombAccessToTooltypes == false ? "F" : null,
            "allowWoCloseVerification":    this.domain.queryData.allowWoCloseVerification == true ? "T" : this.domain.queryData.allowWoCloseVerification == false ? "F" : null,
            "allowAmUseCriteriaStatus":    this.domain.queryData.allowAmUseCriteriaStatus == true ? "T" : this.domain.queryData.allowAmUseCriteriaStatus == false ? "F" : null,
            "allowGtUseCriteriaStatus":    this.domain.queryData.allowGtUseCriteriaStatus == true ? "T" : this.domain.queryData.allowGtUseCriteriaStatus == false ? "F" : null,
            "allowIpUseCriteriaStatus":    this.domain.queryData.allowIpUseCriteriaStatus == true ? "T" : this.domain.queryData.allowIpUseCriteriaStatus == false ? "F" : null,
            "allowRiUseCriteriaStatus":    this.domain.queryData.allowRiUseCriteriaStatus == true ? "T" : this.domain.queryData.allowRiUseCriteriaStatus == false ? "F" : null,
            "allowViewArchive":            this.domain.queryData.allowViewArchive == true ? "T" : this.domain.queryData.allowViewArchive == false ? "F" : null,
            "allowQueryLbuCodeMaint":      this.domain.queryData.allowQueryLbuCodeMaint == true ? "T" : this.domain.queryData.allowQueryLbuCodeMaint == false ? "F" : null,
            "allowModifyAltOperation":     this.domain.queryData.allowModifyAltOperation == true ? "T" : this.domain.queryData.allowModifyAltOperation == false ? "F" : null,
            "limitUserToCurrOp":           this.domain.queryData.limitUserToCurrOp == true ? "T" : this.domain.queryData.limitUserToCurrOp == false ? "F" : null,           
            "RStatus":                     this.domain.active == true ? "A" : "I",            
            "viewOnlySecurityGroup":       this.domain.queryData.viewOnlySecurityGroup == true ? "T" : this.domain.queryData.viewOnlySecurityGroup == false ? "F" : null,
            "businessUnit":                this.userData.businessUnit,
            "allowFreeformToUser":         this.domain.queryData.allowDashboardConfig == true ? "T" : this.domain.queryData.allowDashboardConfig == false ? "F" : null
        };
        this.acSecurityGroupQueryService.getSecurityGroupQueryResult(params).then(data => {
            if (data.securityGroupList) {
                this.domain.securityGroupList = data.securityGroupList;
            } else {
                this.domain.securityGroupList = [];
            }
            this.mapSource = new DevExpress.data.DataSource({
                "store":    this.domain.securityGroupList,
                "paginate": false
            });
            this.domain.currentRecordIndex = null;
            this.domain.currentSelectedRecord = null;
            this.$state.go("app.accesscontrol.acsecuritygroup.acsecuritygrouplist");
        });
    }
}

export default acSecurityGroupQueryController;