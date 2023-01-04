import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { DesignAuthorityDomain } from './designAuthority.domain';
import BaseComponentController from '../../baseComponent.controller';
 
 
export class DesignAuthorityCommonController extends BaseComponentController {
    domain: DesignAuthorityDomain;

    constructor(name: string, dataService: DataService, uiRouter : UIRouter, designAuthorityDomain: DesignAuthorityDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, designAuthorityDomain, tipSharedService);

        this.domain = designAuthorityDomain;
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.codemaintenance.designauthority.designauthoritylist');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.designauthority.designauthorityformview');
    }
}
