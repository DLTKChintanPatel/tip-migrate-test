import {Component, OnDestroy, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {GlobalProductParametersCommonController} from "../globalProductParametersCommon.controller";
import {GlobalProductParametersDomain} from "../globalProductParameters.domain";
import {GenericCodeMaintenanceTabsComponent} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component";
import {TabInfo} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";

@Component({
    selector: 'GPP-Password-Authentication',
    templateUrl: './globalProductParametersPasswordAuthentication.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceTabsComponent
    ]
})
export class GlobalProductParametersPasswordAuthenticationComponent extends GlobalProductParametersCommonController implements OnInit, OnDestroy {
    domain: GlobalProductParametersDomain;

    innerTabInfoList: TabInfo[] = [
        {
            name: 'passwordRequirements',
            url: '/app/accesscontrol/globalproductparameters/globalproductparameterspasswordauthentication/passwordrequirements',
            title: 'PASSWORD_REQUIREMENTS'
        },
        {
            name: 'userAuthentication',
            url: '/app/accesscontrol/globalproductparameters/globalproductparameterspasswordauthentication/userauthentication',
            title: 'USER_AUTHENTICATION'
        }
    ];

    constructor(globalProductParametersDomain: GlobalProductParametersDomain,
                tipSharedService: TipSharedService, router: Router) {
        super('globalProductParametersPasswordAuthentication', globalProductParametersDomain, tipSharedService, router);
        this.domain = globalProductParametersDomain;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
