import { RouterModule, Router } from '@angular/router';
'use strict';

import { Component, OnInit, ChangeDetectionStrategy, signal, computed, input } from '@angular/core';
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
    refreshDataSource = input<number>(0);
    private routerRefresh = signal<number>(0);
    protected readonly viewRefresh = computed(() => this.refreshDataSource() + this.routerRefresh());

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
    	super("genericCodeMaintenanceTabs", angularDataService, navigationService, tipSharedService, router);
  	}

	ngOnInit(): void {
		super.onInit(this.domain);
	}

    onOutletActivate(): void {
        this.routerRefresh.update(v => v + 1);
    }

	trackTabBy(index: number, item: TabInfo) {
		return item.url;
	}

	showTab(tabInfo) : boolean {
		return (!tabInfo.isVisible || tabInfo.isVisible());
	}
}
