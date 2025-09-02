import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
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
        FormsModule
    ],    
})
export class IpGlobalParamsDefault extends IpGlobalParamsController implements OnInit, OnDestroy {

  ipGlobalParamsDefaultService: IpGlobalParamsDefaultService,
  domain: IpGlobalParamsDomain;

  constructor(ipGlobalParamsCriteriaService: IpGlobalParamsDefaultService, domain: IpGlobalParamsDomain, tipSharedService: TipSharedService, ipGlobalParamsService: IpGlobalParamsService) {
    super("ipGlobalParamsDefault", domain, tipSharedService, ipGlobalParamsService);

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

