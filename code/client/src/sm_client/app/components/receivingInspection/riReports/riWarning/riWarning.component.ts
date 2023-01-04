import { OnInit, OnDestroy, Component } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { RiWarningCommonController } from './RiWarningCommon.controller';
import { RiWarningDomain } from './riWarning.domain';
import { RiWarningService } from './riWarning.service';

@Component({
    selector: 'ri-warning',
    templateUrl: './riWarning.html'
  })
export class RiWarning extends RiWarningCommonController implements OnInit, OnDestroy{
    riWarningService: RiWarningService;
    dataService: DataService;
    domain: RiWarningDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;

    constructor(riWarningService: RiWarningService, riWarningDomain: RiWarningDomain, dataService: DataService, 
            messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
            super('riwarning', dataService, uiRouter, riWarningDomain, tipSharedService);
        this.riWarningService = riWarningService;
        this.dataService = dataService;
        this.domain = riWarningDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;

        this.domain.accessType = this.dataService.getUser().getUserData().menuAccessMap.RIfrmRiWarning36.accessType;
    }
    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
}