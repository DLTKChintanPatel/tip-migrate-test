import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { DmHeaderPageDomain } from './dmHeaderPage.domain';

export class DmHeaderPageCommonController extends BaseComponentController {
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService,
        readonly domain: DmHeaderPageDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, domain, tipSharedService, router);
    }

    checkShouldPreventStateChange(goingToState) {
        let shouldPreventStateChange = false;
        let dmHeaderPageTabList = [
            'dmHeaderPageGeneral',
            'dmHeaderPageBody'
        ];
        if (dmHeaderPageTabList.includes(this.name)) {
            let allowedState = [
                '/app/dmheaderpage/dmheaderpagegeneral',
                '/app/dmheaderpage/dmheaderpagebody'
            ];
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        }
        return shouldPreventStateChange;
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        switch (eventType) {
            case "stateChange": {
                super.cleanup();
                let shouldPreventStateChange = this.checkShouldPreventStateChange(transitionInfo.goingToState);
                if (shouldPreventStateChange) {
                    this.showMessageBox('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            }
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}
