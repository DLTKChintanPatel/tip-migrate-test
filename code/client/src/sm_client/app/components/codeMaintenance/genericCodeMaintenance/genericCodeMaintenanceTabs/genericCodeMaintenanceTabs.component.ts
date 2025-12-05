import { RouterModule, Router } from '@angular/router';
'use strict';

import { Component, OnInit, ChangeDetectionStrategy, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TabInfo } from '../genericCodeMaintenance.types';
import { GenericCodeMaintenanceCommonController } from '../genericCodeMaintenanceCommon.controller';

@Component({
	selector: 'tip-code-maintenance-tabs',
	templateUrl: './genericCodeMaintenanceTabs.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class GenericCodeMaintenanceTabsComponent extends GenericCodeMaintenanceCommonController implements OnInit{
    tabInfoList = input<TabInfo[]>([]);
	lang = input.required<Map<string, string>>();

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
    	super("genericCodeMaintenanceTabs", angularDataService, navigationService, tipSharedService, router);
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

	convertStateToRoute(state: string): string {
		return this.navigationService.getRouteForState(state);
	}

}
