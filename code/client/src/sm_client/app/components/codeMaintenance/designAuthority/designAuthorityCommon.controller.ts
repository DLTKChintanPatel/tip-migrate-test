import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import { UIRouter } from '@uirouter/angular';
import { DesignAuthorityDomain } from './designAuthority.domain';
import BaseComponentController from '../../baseComponent.controller';
 
 
export class DesignAuthorityCommonController extends BaseComponentController {
    domain: DesignAuthorityDomain;

    constructor(name: string, angularDataService: AngularDataService, uiRouter : UIRouter, designAuthorityDomain: DesignAuthorityDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, designAuthorityDomain, tipSharedService);

        this.domain = designAuthorityDomain;
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.codemaintenance.designauthority.designauthoritylist');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.designauthority.designauthorityformview');
    }
}
