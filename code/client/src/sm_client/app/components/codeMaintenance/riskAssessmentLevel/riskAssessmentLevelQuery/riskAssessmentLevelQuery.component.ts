// LINT_TAG FC0CDE89133F7BBABF2928F80B51E7621404F680C86DB226F890CB5A910DD6E5
'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// TODO: Fix hlog import - import $log from "hlog";
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { RiskAssessmentLevelDomain } from '../riskAssessmentLevel.domain';
import { RiskAssessmentLevelCommonController } from '../riskAssessmentLevelCommon.controller';
import { RiskAssessmentLevelQueryService } from './riskAssessmentLevelQuery.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'risk-assessment-level-query',
    templateUrl: './riskAssessmentLevelQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ],  })
export class RiskAssessmentLevelQuery extends RiskAssessmentLevelCommonController implements OnInit, OnDestroy {
    riskAssessmentLevelQueryService: RiskAssessmentLevelQueryService;
    dataSerice: AngularDataService;
    domain: RiskAssessmentLevelDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    constructor(riskAssessmentLevelQueryService: RiskAssessmentLevelQueryService, angularDataService: AngularDataService, riskAssessmentLevelDomain: RiskAssessmentLevelDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super('riskAssessmentLevelQuery', angularDataService, navigationService, riskAssessmentLevelDomain, tipSharedService);
        this.riskAssessmentLevelQueryService = riskAssessmentLevelQueryService;
        this.angularDataService = angularDataService;
        this.domain = riskAssessmentLevelDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.initializeVariables();
    }
    
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initializeVariables() {
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = false;
        this.domain.saveDataDisable = true;
    }

    performQuery() {
        let params = {
            "riskAssessmentLevel":       this.domain.userData.riskAssessmentLevel,
            "riskAssessmentDescription": this.domain.userData.riskAssessmentDescription,
            "businessUnit":              this.userData.businessUnit,
            "RStatus":                   this.domain.active == true ? "A" : "I",
            "queryLbu":                  this.domain.userData.usingChildren
        };
        this.riskAssessmentLevelQueryService.getRiskAssessmentLevelListByQuery(params)
            .subscribe(data =>{
                // TODO: Fix hlog usage - $log.info("getRiskAssessmentLevelListByQuery: ", data);
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.riskAssessmentLevelList) {
                        this.domain.originalGridData = data.riskAssessmentLevelList;
                    } else {
                        this.domain.originalGridData = [];
                    }
                    this.domain.currentSelectedRecord = {};
                    this.domain.activeQuery = this.domain.active;
                    this.router.navigate([this.navigationService.getRouteForState('app.mdriskassessmentlevel.mdriskassessmentlevellist')]));
                }
            });
    }

    clear() {
        this.domain.active = true;
        this.domain.clearQueryData();
    }
}// Missing CommonModule export
