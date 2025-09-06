import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { IpGlobalParamsController } from "./ipGlobalParams.controller";
import { IpGlobalParamsDomain } from "./ipGlobalParams.domain";
import { IpGlobalParamsService } from "./ipGlobalParams.service";
import { DownloadModuleTypeSettingsComponent } from "../../downloadModuleTypeSettings/downloadModuleTypeSettings.component";

@Component({
    selector: 'ip-global-params',
    templateUrl: './ipGlobalParams.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        DownloadModuleTypeSettingsComponent
    ],    
})
export class IpGlobalParams extends IpGlobalParamsController implements OnInit, OnDestroy {

    domain: IpGlobalParamsDomain;
    ipGlobalParamsService: IpGlobalParamsService;
    
    @ViewChild(DownloadModuleTypeSettingsComponent) downloadModuleTypeSettingsComponent: DownloadModuleTypeSettingsComponent;

    constructor(ipGlobalParamsService: IpGlobalParamsService, domain: IpGlobalParamsDomain, tipSharedService: TipSharedService, router: Router) {
        super("ipGlobalParams", domain, tipSharedService, ipGlobalParamsService, router);

        this.domain = domain;
        this.ipGlobalParamsService = ipGlobalParamsService;

        this.subscribeToEventQueueService(tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });

    }

    ngOnInit() {
        super.onInit();
        this.domain.accessType = this.userData.menuAccessMap.IPfrmIpSetup478.accessType;
        this.domain.onBusinessUnitUpdated(this.userData);

    }

    ngOnDestroy() {
        super.onDestroy();
    }

    openDownloadModuleTypeSettingsModal(): void {
        this.downloadModuleTypeSettingsComponent.showDownloadModuleTypeSettingsModal("IP_GLOBAL", this.domain.selectedListRow.businessUnit);
    }
}
