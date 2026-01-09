import {Component, OnInit} from '@angular/core';
import {GlobalProductParametersCommonController} from "../globalProductParametersCommon.controller";
import {GlobalProductParametersDomain} from "../globalProductParameters.domain";
import {TipSharedService} from "../../../../../../sharedTools/tipSharedService.service";
import {Router} from '@angular/router';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {GlobalProductParametersAIAgentComponent} from '../globalProductParametersAIAgent/globalProductParametersAIAgent.component';

@Component({
    selector: 'global-product-parameters-dela-status',
    templateUrl: './globalProductParametersDelaStatus.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GlobalProductParametersAIAgentComponent
    ]
})
export class GlobalProductParametersDelaStatusComponent extends GlobalProductParametersCommonController implements OnInit {
    domain: GlobalProductParametersDomain;
    activeSubTab: string = 'setup'; // Default to Setup tab

    constructor(
        globalProductParametersDomain: GlobalProductParametersDomain,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super("globalProductParametersDelaStatus", globalProductParametersDomain, tipSharedService, router);
        this.domain = globalProductParametersDomain;
    }

    ngOnInit(): void {
        super.onInit();
    }
}
