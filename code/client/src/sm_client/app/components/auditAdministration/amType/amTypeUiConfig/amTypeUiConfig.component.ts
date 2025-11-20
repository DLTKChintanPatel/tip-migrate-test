import { RouterModule } from '@angular/router';
'use strict';
import { AmTypeDomain } from './../amType.domain';
import { AmTypeService } from './../amType.service';
import { AmTypeCommonController } from './../amTypeCommon.controller';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';
import { AuditProcessDomain } from '../../../auditProcess/auditProcess.domain';
import { AuditProcessService } from '../../../auditProcess/auditProcess.service';

@Component({
	selector: 'am-type-ui-config',
    templateUrl: './amTypeUiConfig.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        LanguageOptionsComponent
    ],
    providers: [
        AuditProcessDomain,
        AuditProcessService
    ]
})

export class AmTypeUiConfigComponent extends AmTypeCommonController implements OnInit, OnDestroy {
    languageOptionClassName: string;
    generalUiConfig: string;
    autoAssign: string;

    constructor(
        public domain: AmTypeDomain, 
        public auditProcessDomain: AuditProcessDomain,
        public auditProcessService: AuditProcessService,
        public tipSharedService: TipSharedService, 
        public amTypeService: AmTypeService, 
        public navigationService: NavigationService, 
        public router: Router
    ) {
        super("amTypeUiConfig", domain, tipSharedService, amTypeService, navigationService, router);
        
        // Initialize audit process domain with user data from amtype domain
        if (this.domain.queryData) {
            this.auditProcessDomain.onBusinessUnitUpdated(this.domain.queryData);
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.languageOptionClassName = "pull-right form-inline";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

