// LINT_TAG 6A63B3F1725B22D190618D968A8B43E2677D32BB4B70A3FD534BF8964E3BA1C6
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { UIRouter } from '@uirouter/angular';
import CaTypeCommonController from '../caTypeCommonController';
import { CaTypeService } from '../caType.service';
import { CaTypeDomain } from '../caType.domain';
import { CaTypeRelationsService } from './caTypeRelations.service';


@Component({
    selector: 'ca-type-relations',
    templateUrl: './caTypeRelations.html',
    standalone: false
})
export class CaTypeRelations extends CaTypeCommonController implements OnInit, OnDestroy {

    constructor(caTypeRelationsService: CaTypeRelationsService, 
        caTypeDomain: CaTypeDomain, caTypeService: CaTypeService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("caTypeRelations", caTypeService, caTypeDomain, uiRouter, tipSharedService);
        
    }
    
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }


}
