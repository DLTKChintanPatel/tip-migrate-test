// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { SamplingService } from './sampling.service';
import { RiParametersDomain } from '../riParameters.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import $log from 'hlog';

import { RiParametersCommonController } from '../riParametersCommon.controller';

@Component({
    selector: 'ri-parameters-form-view',
    templateUrl: './sampling.html'
})
export class Sampling extends RiParametersCommonController implements OnInit, OnDestroy {
    samplingService: SamplingService;
    dataService: DataService;
    domain: RiParametersDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newRiParametersRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;
    checkBoxes: string[];
    dispRiNcBthHstOptions: { option: string; label: any; }[];
    srStatusNotifyOptions: { option: string; label: any; }[];

    constructor(samplingService: SamplingService,
            riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService) {
        super("sampling", samplingService, riParametersDomain, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
