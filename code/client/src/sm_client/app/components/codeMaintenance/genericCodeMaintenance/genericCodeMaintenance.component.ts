import { Component, Inject, Input, OnInit } from '@angular/core';
import { UIRouter } from '@uirouter/angular';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { GenericCodeMaintenanceCommonController } from './genericCodeMaintenanceCommon.controller';

@Component({
	selector: 'tip-code-maintenance',
	templateUrl: './genericCodeMaintenance.html'
})
export class GenericCodeMaintenanceComponent extends GenericCodeMaintenanceCommonController implements OnInit{
	@Input() lang: Map<string, string>;
	@Input() title: string;
	@Input() domain: any;

    constructor(dataService: DataService, uiRouter: UIRouter, @Inject('$rootScope') rootScope: any) {
        super("countryCodeFormView", dataService, uiRouter, rootScope);
    }

    ngOnInit(): void {
        super.onInit(this.domain);
    }

}
