// LINT_TAG 902E7D086AA978B03CD300C0045692BA09BBE493C7C4061F3C372063F29C5977
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { UIRouter } from '@uirouter/angular';
import { TipSharedService } from '../../../../../../sharedTools/tipSharedService.service';
import { ApqTypeRelationsService } from './apqTypeRelations.service';
import { ApqTypeService } from '../apqType.service';
import { ApqTypeDomain } from '../apqType.domain';
import ApqTypeCommonController from '../apqTypeCommonController';

@Component({
    selector: 'apq-type-relations',
    templateUrl: './apqTypeRelations.html',
    standalone: false
})
export class ApqTypeRelations extends ApqTypeCommonController implements OnInit, OnDestroy {

    constructor(apqTypeRelationsService: ApqTypeRelationsService, apqTypeDomain: ApqTypeDomain,
        apqTypeService: ApqTypeService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("apqTypeRelations", apqTypeService, apqTypeDomain, uiRouter, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
