import { RouterModule } from '@angular/router';import { Component,
        OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SamplingService } from './sampling.service';
import { RiParametersDomain } from '../riParameters.domain';

import { RiParametersCommonController } from '../riParametersCommon.controller';
import { RiParametersService } from '../riParameters.service';

@Component({
    selector: 'ri-parameters-sampling',
    templateUrl: './sampling.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})
export class Sampling extends RiParametersCommonController implements OnInit, OnDestroy {
    samplingService: SamplingService;
    angularDataService: AngularDataService;
    domain: RiParametersDomain;

    constructor(riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService,
            riParametersService: RiParametersService, router: Router) {
        super("sampling", riParametersService, riParametersDomain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
