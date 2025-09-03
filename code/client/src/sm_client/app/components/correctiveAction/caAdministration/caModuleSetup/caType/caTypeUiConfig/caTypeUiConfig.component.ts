// LINT_TAG 92A972EA90054F9746B956A6C331AF2028CC21ED48E7EB3E8D634AC576096310
'use strict';

import { Component, OnDestroy, OnInit } from '@angular/core';
import { UIRouter } from '@uirouter/angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CaTypeDomain } from '../caType.domain';
import { CaTypeService } from '../caType.service';
import CaTypeCommonController from '../caTypeCommonController';

@Component({
    selector: 'ca-type-ui-config',
    templateUrl: './caTypeUiConfig.html',
    standalone: false
})
export class CaTypeUiConfig extends CaTypeCommonController implements OnInit, OnDestroy {
    languageOptionClassName: string;
    constructor(caTypeService: CaTypeService, caTypeDomain: CaTypeDomain, 
            uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("caTypeUiConfig", caTypeService, caTypeDomain, uiRouter, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.languageOptionClassName = "pull-right form-inline";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

