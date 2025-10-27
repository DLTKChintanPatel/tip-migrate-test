import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { IpGlobalParamsController } from "../ipGlobalParams.controller";
import { IpGlobalParamsDomain } from "../ipGlobalParams.domain";
import { IpGlobalParamsService } from "../ipGlobalParams.service";
import { IpGlobalParamsActivationService } from "./ipGlobalParamsActivation.service";

@Component({
    selector: 'ip-global-params-activation',
    templateUrl: './ipGlobalParamsActivation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],
})
export class IpGlobalParamsActivation extends IpGlobalParamsController implements OnInit, OnDestroy {

    constructor(public ipGlobalParamsActivationService: IpGlobalParamsActivationService, public domain: IpGlobalParamsDomain, tipSharedService: TipSharedService, ipGlobalParamsService: IpGlobalParamsService, router: Router) {
        super("ipGlobalParamsActivation", domain, tipSharedService, ipGlobalParamsService, router);

    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {

        super.onDestroy();
        
    }

}// Missing CommonModule export
