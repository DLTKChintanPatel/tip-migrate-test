import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { IpGlobalParamsController } from "../ipGlobalParams.controller";
import { IpGlobalParamsDomain } from "../ipGlobalParams.domain";
import { IpGlobalParamsService } from "../ipGlobalParams.service";
import { IpGlobalParamsDefaultService } from "./ipGlobalParamsDefault.service";

@Component({
    selector: 'ip-global-params-default',
    templateUrl: './ipGlobalParamsDefault.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],
})
export class IpGlobalParamsDefault extends IpGlobalParamsController implements OnInit, OnDestroy {

  ipGlobalParamsDefaultService: IpGlobalParamsDefaultService;
  domain: IpGlobalParamsDomain;

  constructor(ipGlobalParamsCriteriaService: IpGlobalParamsDefaultService, domain: IpGlobalParamsDomain, tipSharedService: TipSharedService, ipGlobalParamsService: IpGlobalParamsService, router: Router) {
    super("ipGlobalParamsDefault", domain, tipSharedService, ipGlobalParamsService, router);

    this.domain = domain;
    this.ipGlobalParamsDefaultService = ipGlobalParamsCriteriaService;
    }

    ngOnInit(): void {
      super.onInit();
    }

    ngOnDestroy(): void {
      super.onDestroy();
     }

    methodChanged () {
    this.getAqlSampleListByPlanCode();
    this.dataChanged();
   }

   orderByAqlList() {
    return this.domain.aqlArrayList.sort((a,b) => {
        return a.order > b.order ? 1 : a.order === b.order ? 0 : -1;
    })
}

}

