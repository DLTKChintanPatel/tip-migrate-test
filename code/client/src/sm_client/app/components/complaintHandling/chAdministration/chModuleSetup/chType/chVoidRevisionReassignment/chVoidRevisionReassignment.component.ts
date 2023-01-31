// LINT_TAG 56B2383570A76A8E36E74BF4E70E1B430EE14D3F9A067C470A702E8CA30B893D
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChTypeDomain } from '../chType.domain';
import { ChTypeService } from '../chType.service';
import { chTypeCommonController } from '../chTypeCommon.controller';
import { ChVoidRevisionReassignmentService } from './chVoidRevisionReassignment.service';

@Component({
    selector: 'ch-void-revision-reassignment',
    templateUrl: './chVoidRevisionReassignment.html'
})
export class ChVoidRevisionReassignmentComponent extends chTypeCommonController implements OnInit, OnDestroy {
    chVoidRevisionReassignmentService: ChVoidRevisionReassignmentService;
    domain: ChTypeDomain;
    chTypeService: ChTypeService;
    constructor(chVoidRevisionReassignmentService: ChVoidRevisionReassignmentService, chTypeDomain: ChTypeDomain, chTypeService: ChTypeService, tipSharedService: TipSharedService) {
        super("chVoidRevisionReassignment", chTypeDomain, tipSharedService);
        this.chVoidRevisionReassignmentService = chVoidRevisionReassignmentService;
        this.domain = chTypeDomain;
        this.chTypeService = chTypeService;
    }
    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
}
