import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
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
            tipSharedService: TipSharedService, router: Router) {
        super("snParamsTraceableConfig", snParamsDomain, tipSharedService, snParamsService, router);
    }
}
