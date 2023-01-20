import $log from 'hlog';
import BaseComponentController from '../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { LetterDistributionDomain } from './letterDistribution.domain';
import { LetterDistributionService } from './letterDistribution.svc';
import { SrVendorLetter } from 'src/sm_client/app/common/dataservice/domain/srVendorLetter.model';
import { SrVendorType } from 'src/sm_client/app/common/dataservice/domain/srVendorType.model';
import { SrCategoryDTO } from 'src/sm_client/app/common/dataservice/dto/srCategoryDTO.model';

export class LetterDistributionCommonController extends BaseComponentController {
    getGoingToState(): any {
        throw new Error('Method not implemented.');
    }
    domain: LetterDistributionDomain;
    letterDistributionService: LetterDistributionService;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(name: string, letterDistributionDomain: LetterDistributionDomain, letterDistributionService: LetterDistributionService, tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, letterDistributionDomain, tipSharedService);
        this.domain = letterDistributionDomain;
        this.letterDistributionService = letterDistributionService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

	trackBySrVendorLetterPk(index: number, item: SrVendorLetter) {
		return item.srVendorLetterPk;
	}

	trackBySrVendorTypePk(index: number, item: SrVendorType) {
		return item.srVendorTypePk;
	}

	trackBySrSetupPk(index: number, item: SrCategoryDTO) {
		return item.srSetupPk;
	}
}