import { Router } from '@angular/router';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import {ApqVoidDomain} from './apqVoid.domain';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

export class ApqVoidCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    apqVoidService: any;
    domain: ApqVoidDomain;
 
    constructor(name: string, apqVoidService: any, angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, apqVoidDomain: ApqVoidDomain, tipSharedService: TipSharedService, protected router: Router) {
        super(name, angularDataService, navigationService, apqVoidDomain, tipSharedService, router);
        this.domain = apqVoidDomain;
        this.apqVoidService = apqVoidService;
        this.messageDialogBoxService = messageDialogBoxService;
    }
    setAccess() {
        if (this.userData && this.userData.menuAccessMap && this.userData.menuAccessMap.APQfrmApqVoid1079
            && this.userData.menuAccessMap.APQfrmApqVoid1079.accessType != 'N') {
            let access = this.userData.menuAccessMap.APQfrmApqVoid1079.accessType;
            if (access == 'E') {
                this.domain.readOnly = false;
            } else if (access == 'V') {
                this.domain.readOnly = true;
            }
        } else {
            // access state error, you shouldn't have gotten here
            this.domain.readOnly = true;
            this.warningMessage = "You are not authorized to access APQ Void";
            this.router.navigate(['error'], { queryParams: { "data": this.warningMessage } });
        }
    }
    navigateToPage(pageName, params, reloadPage) {
        let pagePath = 'app.apqvoid.' + pageName;
        if (reloadPage) {
            this.router.navigate([this.navigationService.getRouteForState(pagePath)], { queryParams: params }).then(() => window.location.reload());
        } else {
            this.router.navigate([this.navigationService.getRouteForState(pagePath)], { queryParams: params });
        }
    }
}
