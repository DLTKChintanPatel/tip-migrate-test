import { OnInit, OnDestroy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { RiWarningCommonController } from './RiWarningCommon.controller';
import { RiWarningDomain } from './riWarning.domain';
import { RiWarningService } from './riWarning.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
@Component({
    selector: 'ri-warning',
    templateUrl: './riWarning.html',
    standalone: true,
    imports: [
        CommonModule,
        GenericCodeMaintenanceTabsComponent
    ]
  })
export class RiWarning extends RiWarningCommonController implements OnInit, OnDestroy{
    riWarningService: RiWarningService;
    domain: RiWarningDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    constructor(riWarningService: RiWarningService, riWarningDomain: RiWarningDomain,
            messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, protected router: Router) {
            super('riwarning', navigationService, riWarningDomain, tipSharedService, router);
        this.riWarningService = riWarningService;
        this.domain = riWarningDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;

        this.domain.accessType = this.userData?.menuAccessMap.RIfrmRiWarning36?.accessType;
    }
    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
}
