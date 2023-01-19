import { GSamplePlans } from "src/sm_client/app/common/dataservice/domain/GSamplePlans.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { SampleMethodToSampleSizeDomain } from "./sampleMethodToSampleSize.domain";

export class SampleMethodToSampleSizeCommonController extends BaseComponentController {

    domain: SampleMethodToSampleSizeDomain;
    constructor(name: string, sampleMethodToSampleSizeDomain: SampleMethodToSampleSizeDomain, tipSharedService: TipSharedService) {
        super("sampleMethodToSampleSize", tipSharedService.dataService, tipSharedService.uiRouter, sampleMethodToSampleSizeDomain, tipSharedService)
        this.domain = sampleMethodToSampleSizeDomain;
    }
    onInit(): void {
        this.domain.onBusinessUnitUpdated(this.userData);
        super.onInit();
    }

    setRecord(record: GSamplePlans) {
        this.domain.currentSelectedRecord = record;
        this.domain.originalGridData = [];
        this.domain.currentSelectedIndex = 0;
        this.domain.currentSampleMethodListGridData = [];
        this.domain.dispatchEvent('SAMPLE_METHOD_RECORD_CHANGED');
    }

    navToFormViewTab() {
        this.tipSharedService.uiRouter.stateService.go('app.codemaintenance.samplemethodtosamplesize.samplemethodtosamplesizeformview');
    }

    navToQueryTab() {
        this.tipSharedService.uiRouter.stateService.go('app.codemaintenance.samplemethodtosamplesize.samplemethodtosamplesizequery');
    }

    navToListTab() {
        this.tipSharedService.uiRouter.stateService.go('app.codemaintenance.samplemethodtosamplesize.samplemethodtosamplesizelist');
    }
}