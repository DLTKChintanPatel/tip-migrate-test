// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, Input, OnInit, Inject } from '@angular/core';
import { UIRouter } from '@uirouter/angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TabInfo } from '../genericCodeMaintenance.types';
import { GenericCodeMaintenanceCommonController } from '../genericCodeMaintenanceCommon.controller';

@Component({
    selector: 'tip-code-maintenance-tabs',
    templateUrl: './genericCodeMaintenanceTabs.html',
    standalone: false
})
export class GenericCodeMaintenanceTabsComponent extends GenericCodeMaintenanceCommonController implements OnInit{
    @Input() tabInfoList: TabInfo[] = [];
	@Input() lang: Map<string, string>;

    constructor(angularDataService: AngularDataService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
    	super("genericCodeMaintenanceTabs", angularDataService, uiRouter, tipSharedService);
  	}

	ngOnInit(): void {
		super.onInit(this.domain);
	}

	trackTabBy(index: number, item: TabInfo) {
		return item.url;
	}

	showTab(tabInfo) : boolean {
		return (!tabInfo.isVisible || tabInfo.isVisible());
	}

}
