// LINT_TAG 52B85ECF10C08D896CE0FDA6D6FA1ED1F7FE8B50A1A7510AEDDA05794553019D
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import BaseComponentController from '../../../../../baseComponent.controller';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AcSecurityGroupQueryService } from './acSecurityGroupQuery.service';
import { AcSecurityGroupDomain } from '../acSecurityGroup.domain';
import { TipSharedService } from '../../../../../../sharedTools/tipSharedService.service';
import DataSource from 'devextreme/data/data_source';
import { triStateCheckBoxToggled } from '../../../../../../utils/dxUtils/dxCheckboxUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'ac-security-group-query',
    templateUrl: './acSecurityGroupQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ],    
})
export class AcSecurityGroupQueryComponent extends BaseComponentController implements OnInit, OnDestroy{
    domain: AcSecurityGroupDomain;
    acSecurityGroupQueryService: AcSecurityGroupQueryService;
    angularDataService: AngularDataService;
    mapSource: DataSource<any, any>;

    constructor(acSecurityGroupQueryService : AcSecurityGroupQueryService, angularDataService: AngularDataService, acSecurityGroupDomain: AcSecurityGroupDomain, navigationService: NavigationService, tipSharedService: TipSharedService){
        super("acSecurityGroupQuery", angularDataService, navigationService, acSecurityGroupDomain,  tipSharedService);
        this.domain = acSecurityGroupDomain;
        this.acSecurityGroupQueryService = acSecurityGroupQueryService;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();

        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("app.accesscontrol.acsecuritygroup")) {
            this.domain.clear();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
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
        this.acSecurityGroupQueryService.getSecurityGroupQueryResult(params).subscribe(data => {
            if (data.securityGroupList) {
                this.domain.securityGroupList = data.securityGroupList;
            } else {
                this.domain.securityGroupList = [];
            }
            this.mapSource = new DataSource({
                "store":    this.domain.securityGroupList,
                "paginate": false
            });
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = {};
            this.navigationService.goToState("app.accesscontrol.acsecuritygroup.acsecuritygrouplist");
        });
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
