import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { SampleMethodToSampleSizeDomain } from "./sampleMethodToSampleSize.domain";

export class SampleMethodToSampleSizeCommonController extends BaseComponentController {

    domain: SampleMethodToSampleSizeDomain;
    constructor(name: string, sampleMethodToSampleSizeDomain: SampleMethodToSampleSizeDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, sampleMethodToSampleSizeDomain, tipSharedService)
        this.domain = sampleMethodToSampleSizeDomain;
    }
    onInit(): void {
        this.domain.onBusinessUnitUpdated(this.userData);
        super.onInit();
    }

    navToFormViewTab(): void {
        this.tipSharedService.navigationService.goToState('app.codemaintenance.samplemethodtosamplesize.samplemethodtosamplesizeformview');
    }

    navToQueryTab(): void {
        this.tipSharedService.navigationService.goToState('app.codemaintenance.samplemethodtosamplesize.samplemethodtosamplesizequery');
    }

    navToListTab(): void {
        this.tipSharedService.navigationService.goToState('app.codemaintenance.samplemethodtosamplesize.samplemethodtosamplesizelist');
    }
}