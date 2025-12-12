import { Router } from '@angular/router';
import {ApqVoidDomain} from './apqVoid.domain';
import BaseComponentController from '../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

export class ApqVoidCommonController extends BaseComponentController {
    domain: ApqVoidDomain;
 
    constructor(name: string, apqVoidDomain: ApqVoidDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, apqVoidDomain, tipSharedService, router);
        this.domain = apqVoidDomain;
    }

    setAccess() {
        if (this.userData && this.userData.menuAccessMap && this.userData.menuAccessMap.APQfrmApqVoid1079
            && this.userData.menuAccessMap.APQfrmApqVoid1079.accessType != 'N') {
            let access = this.userData.menuAccessMap.APQfrmApqVoid1079.accessType;
            if (access == 'E') {
                this.domain.readOnly.set(false);
            } else if (access == 'V') {
                this.domain.readOnly.set(true);
            }
        } else {
            // access state error, you shouldn't have gotten here
            this.domain.readOnly.set(true);
            this.warningMessage = this.getVariMessage("SECURITY_VIOLATION_MESSAGE");
            this.navigate(['/error'], { "data": this.warningMessage });
        }
    }

    navigateToPage(pageName: string, params: any, reloadPage: boolean) {
        let pagePath = '/app/apqvoid.' + pageName;
        if (reloadPage) {
            this.navigateWithReload(this.convertStateToRoute(pagePath), params);
        } else {
            this.navigate([this.convertStateToRoute(pagePath)], params);
        }
    }
}
