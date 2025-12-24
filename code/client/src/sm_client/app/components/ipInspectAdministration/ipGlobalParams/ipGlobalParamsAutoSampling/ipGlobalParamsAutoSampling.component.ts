import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { IpGlobalParamsController } from "../ipGlobalParams.controller";
import { IpGlobalParamsDomain } from "../ipGlobalParams.domain";
import { IpGlobalParamsService } from "../ipGlobalParams.service";
import { IpGlobalParamsAutoSamplingService } from "./ipGlobalParamsAutoSampling.service";

@Component({
    selector: 'ip-global-params-auto-sampling',
    templateUrl: './ipGlobalParamsAutoSampling.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],
})
export class IpGlobalParamsAutoSampling extends IpGlobalParamsController implements OnInit, OnDestroy {

    ipGlobalParamsAutoSamplingService: IpGlobalParamsAutoSamplingService;
    domain: IpGlobalParamsDomain;
    initMinorMajorSampLevelArray: string[];
    initSampleLevelArray: string[];
    autoSampRunDate: string;

    constructor(ipGlobalParamsAutoSamplingService: IpGlobalParamsAutoSamplingService, domain: IpGlobalParamsDomain, tipSharedService: TipSharedService, ipGlobalParamsService: IpGlobalParamsService, router: Router) {
        super("ipGlobalParamsAutoSampling", domain, tipSharedService, ipGlobalParamsService, router);

        this.domain = domain;
        this.ipGlobalParamsAutoSamplingService = ipGlobalParamsAutoSamplingService;

    }

    ngOnInit(): void {
        super.onInit();
     
    }

    initiate(): void {
        this.initMinorMajorSampLevelArray = ["","1916-I","1916-II","1916-III","1916-IV","1916-V","1916-VI","1916-VII","1916-R","1916-T"];
        this.initSampleLevelArray = ["Z14N","Z14R","Z14T"]
        this.loadScreenData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadScreenData(){
        this.autoSampRunDate = dateToFrmtDateDetailed(this.domain.selectedListRow.autoSampRunDate);
    }

    orderByAutoLevel() {
        return this.domain.autoLevelElementArrayList.sort((a,b) => {
            return a.autoLevel > b.autoLevel ? 1 : a.autoLevel === b.autoLevel ? 0 : -1;
        })
    }
    
}// Missing CommonModule export
