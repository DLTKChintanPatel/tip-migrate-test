'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AmTypeDomain } from '../../amType.domain';
import { AmTypeService } from '../../amType.service';
import { AmTypeCommonController } from '../../amTypeCommon.controller';

@Component({
    selector: 'am-type-ui-config-am-result',
    template: `
        <div class="container-fluid">
            <div class="row">
                <div class="col-md-12">
                    <h4>{{vari[0].AUDIT_RESULTS}} {{vari[0].UI_CONFIGURATION}}</h4>
                    <p>UI Configuration settings for Audit Result screens will be displayed here.</p>
                    <div class="alert alert-info">
                        <i class="glyphicon glyphicon-info-sign"></i>
                        This component is ready for UI configuration implementation.
                    </div>
                </div>
            </div>
        </div>
    `,
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ]
})
export class AmTypeUiConfigAmResultComponent extends AmTypeCommonController implements OnInit, OnDestroy {
    
    constructor(
        amTypeService: AmTypeService,
        amTypeDomain: AmTypeDomain,
        navigationService: NavigationService,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super("amTypeUiConfigAmResult", amTypeDomain, tipSharedService, amTypeService, navigationService, router);
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngOnDestroy(): void {
        super.onDestroy();
    }
}