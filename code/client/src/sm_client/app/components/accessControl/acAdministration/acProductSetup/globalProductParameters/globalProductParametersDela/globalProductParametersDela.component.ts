import {Component, OnInit} from '@angular/core';
import {GlobalProductParametersCommonController} from "../globalProductParametersCommon.controller";
import {GlobalProductParametersDomain} from "../globalProductParameters.domain";
import {TipSharedService} from "../../../../../../sharedTools/tipSharedService.service";
import {TabInfo} from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import {Router} from '@angular/router';
import {GenericCodeMaintenanceTabsComponent} from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component";
import {CommonModule} from "@angular/common";

@Component({
    selector: 'global-product-parameters-dela',
    templateUrl: './globalProductParametersDela.html',
    standalone: true,
    imports: [
        CommonModule,
        GenericCodeMaintenanceTabsComponent
    ]
})
export class GlobalProductParametersDelaComponent extends GlobalProductParametersCommonController implements OnInit {
    domain: GlobalProductParametersDomain;
    vari: any[];

    constructor(
        globalProductParametersDomain: GlobalProductParametersDomain,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super("globalProductParametersDela", globalProductParametersDomain, tipSharedService, router);
        this.domain = globalProductParametersDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.vari = this.angularDataService.returnLanguage();
    }

    getDelaTabInfoList(): TabInfo[] {
        return [
            {
                "name": "setup",
                "url": "app.accesscontrol.globalproductparameters.globalproductparametersdela.setup",
                "title": "DELA_SETUP"
            },
            {
                "name": "status",
                "url": "app.accesscontrol.globalproductparameters.globalproductparametersdela.status",
                "title": "DELA_STATUS_MONITORING"
            }
        ];
    }
}
