// LINT_TAG 92A972EA90054F9746B956A6C331AF2028CC21ED48E7EB3E8D634AC576096310
'use strict';

import { Component, OnDestroy, OnInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GtTypeService } from '../gtType.service';
import { GtTypeDomain } from '../gtType.domain';
import { GtTypeCommonController } from '../gtTypeCommon.controller';

@Component({
	selector: 'nc-type-setup-ui-config',
    templateUrl: './gtTypeUiConfig.html'
  })
export class GtTypeUiConfig extends GtTypeCommonController implements OnInit, OnDestroy {
    
    constructor(gtTypeService: GtTypeService, gtTypeDomain: GtTypeDomain, 
            tipSharedService: TipSharedService) {
        super("gtTypeUiConfig", gtTypeDomain, tipSharedService, gtTypeService);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

