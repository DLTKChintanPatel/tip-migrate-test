// LINT_TAG 52B85ECF10C08D896CE0FDA6D6FA1ED1F7FE8B50A1A7510AEDDA05794553019D
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import BaseComponentController from '../../../../../baseComponent.controller';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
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

    constructor(acSecurityGroupQueryService : AcSecurityGroupQueryService, angularDataService: AngularDataService, acSecurityGroupDomain: AcSecurityGroupDomain, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router){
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
        this.domain.userData = {};
    }

    queryData() {
        let params = {
            "securityGroup":               this.domain.userData.securityGroup,
            "securityDesc":                this.domain.userData.securityDesc,
            "itarAllowFindPartForm":       this.domain.userData.itarAllowFindPartForm == true ? "T" : this.domain.userData.itarAllowFindPartForm == false ? "F" : null,
            "itarAllowFindProcessForm":    this.domain.userData.itarAllowFindProcessForm == true ? "T" : this.domain.userData.itarAllowFindProcessForm == false ? "F" : null,
            "allowDashboardConfig":        this.domain.userData.allowDashboardConfig == true ? "T" : this.domain.userData.allowDashboardConfig == false ? "F" : null,
            "allowProprietaryAttachments": this.domain.userData.allowProprietaryAttachments == true ? "T" : this.domain.userData.allowProprietaryAttachments == false ? "F" : null,
            "allowEnterpriseIdChange":     this.domain.userData.allowEnterpriseIdChange == true ? "T" : this.domain.userData.allowEnterpriseIdChange == false ? "F" : null,
            "allowToReprintSerialnum":     this.domain.userData.allowToReprintSerialnum == true ? "T" : this.domain.userData.allowToReprintSerialnum == false ? "F" : null,
            "enablePartControl":           this.domain.userData.enablePartControl == true ? "T" : this.domain.userData.enablePartControl == false ? "F" : null,
            "allowPartHoldRelease":        this.domain.userData.allowPartHoldRelease == true ? "T" : this.domain.userData.allowPartHoldRelease == false ? "F" : null,
            "allowCombAccessToTooltypes":  this.domain.userData.allowCombAccessToTooltypes == true ? "T" : this.domain.userData.allowCombAccessToTooltypes == false ? "F" : null,
            "allowWoCloseVerification":    this.domain.userData.allowWoCloseVerification == true ? "T" : this.domain.userData.allowWoCloseVerification == false ? "F" : null,
            "allowAmUseCriteriaStatus":    this.domain.userData.allowAmUseCriteriaStatus == true ? "T" : this.domain.userData.allowAmUseCriteriaStatus == false ? "F" : null,
            "allowGtUseCriteriaStatus":    this.domain.userData.allowGtUseCriteriaStatus == true ? "T" : this.domain.userData.allowGtUseCriteriaStatus == false ? "F" : null,
            "allowIpUseCriteriaStatus":    this.domain.userData.allowIpUseCriteriaStatus == true ? "T" : this.domain.userData.allowIpUseCriteriaStatus == false ? "F" : null,
            "allowRiUseCriteriaStatus":    this.domain.userData.allowRiUseCriteriaStatus == true ? "T" : this.domain.userData.allowRiUseCriteriaStatus == false ? "F" : null,
            "allowViewArchive":            this.domain.userData.allowViewArchive == true ? "T" : this.domain.userData.allowViewArchive == false ? "F" : null,
            "allowQueryLbuCodeMaint":      this.domain.userData.allowQueryLbuCodeMaint == true ? "T" : this.domain.userData.allowQueryLbuCodeMaint == false ? "F" : null,
            "allowModifyAltOperation":     this.domain.userData.allowModifyAltOperation == true ? "T" : this.domain.userData.allowModifyAltOperation == false ? "F" : null,
            "limitUserToCurrOp":           this.domain.userData.limitUserToCurrOp == true ? "T" : this.domain.userData.limitUserToCurrOp == false ? "F" : null,
            "RStatus":                     this.domain.active == true ? "A" : "I",
            "viewOnlySecurityGroup":       this.domain.userData.viewOnlySecurityGroup == true ? "T" : this.domain.userData.viewOnlySecurityGroup == false ? "F" : null,
            "businessUnit":                this.userData.businessUnit,
            "allowFreeformToUser":         this.domain.userData.allowDashboardConfig == true ? "T" : this.domain.userData.allowDashboardConfig == false ? "F" : null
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
            this.router.navigate([this.navigationService.getRouteForState('app.accesscontrol.acsecuritygroup.acsecuritygrouplist')]));
        });
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
