import { RouterModule } from '@angular/router';// LINT_TAG 92A972EA90054F9746B956A6C331AF2028CC21ED48E7EB3E8D634AC576096310
'use strict';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SnParamsService } from '../snParams.service';
import { SnParamsDomain } from '../snParams.domain';
import { SnParamsCommonController } from '../snParamsCommon.controller';

@Component({
	selector: 'sn-params-traceable-config',
    templateUrl: './snParamsTraceableConfig.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})
export class SnParamsTraceableConfig extends SnParamsCommonController {
    constructor(snParamsDomain: SnParamsDomain, snParamsService: SnParamsService,
            tipSharedService: TipSharedService) {
        super("snParamsTraceableConfig", snParamsDomain, tipSharedService, snParamsService);
    }
}
