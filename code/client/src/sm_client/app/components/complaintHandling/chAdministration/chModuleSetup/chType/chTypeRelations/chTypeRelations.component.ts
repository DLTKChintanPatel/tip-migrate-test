'use strict';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChTypeDomain } from '../chType.domain';
import { ChTypeService } from '../chType.service';
import { ChTypeCommonController } from '../chTypeCommon.controller';
import { CaTypeRelationsService } from './chTypeRelations.service';

@Component({
    selector: 'ch-type-relations',
    templateUrl: './chTypeRelations.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class ChTypeRelationsComponent extends ChTypeCommonController {
    messageDialogBoxService: MessageDialogBoxService;
    constructor(public chTypeRelationsService: CaTypeRelationsService, public domain: ChTypeDomain, public chTypeService: ChTypeService, public tipSharedService: TipSharedService, router: Router) {
        super("chTypeRelations", domain, tipSharedService, router);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }
}
