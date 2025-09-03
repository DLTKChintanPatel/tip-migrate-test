// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, Inject, Input } from '@angular/core';
import { UIRouter } from '@uirouter/angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { GenericCodeMaintenanceCommonController } from '../genericCodeMaintenanceCommon.controller';

@Component({
    selector: 'tip-code-maintenance-query',
    templateUrl: './genericCodeMaintenanceQuery.html',
    standalone: false
})
export class GenericCodeMaintenanceQueryComponent extends GenericCodeMaintenanceCommonController implements OnInit{
	@Input() domain: CodeMaintenanceDomainInterface<any, any>;

    constructor(angularDataService: AngularDataService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
    	super("genericQuery", angularDataService, uiRouter, tipSharedService);
  	}

	ngOnInit(): void {
		super.onInit(this.domain);
	}
}
