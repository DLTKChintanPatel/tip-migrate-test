import { OnInit, OnDestroy, Component } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { RiWarningCommonController } from './riWarningCommon.controller';
import { RiWarningDomain } from './riWarning.domain';
import { RiWarningService } from './riWarning.service';

@Component({
    selector: 'ri-warning',
    templateUrl: './riWarning.html'
  })
export class RiWarning extends RiWarningCommonController implements OnInit, OnDestroy{
    riWarningService: RiWarningService;
    domain: RiWarningDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    constructor(riWarningService: RiWarningService, riWarningDomain: RiWarningDomain, 
            messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
            super('riwarning', uiRouter, riWarningDomain, tipSharedService);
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