'use strict';

import { Component, OnInit, Inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { GenericCodeMaintenanceCommonController } from '../genericCodeMaintenanceCommon.controller';

@Component({
	selector: 'tip-code-maintenance-query',
	templateUrl: './genericCodeMaintenanceQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],  })
export class GenericCodeMaintenanceQueryComponent extends GenericCodeMaintenanceCommonController implements OnInit{
	@Input() domain: CodeMaintenanceDomainInterface<any, any>;

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
    	super("genericQuery", angularDataService, navigationService, tipSharedService, router);
  	}

	ngOnInit(): void {
		super.onInit(this.domain);
	}

	performQuery(): void {
		// Dispatch query event to trigger query execution
		if (this.domain) {
			this.domain.dispatchEvent('QUERY_REQUESTED');
		}
	}
}
