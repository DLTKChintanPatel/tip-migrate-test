import { Component, Inject, Input, OnInit } from '@angular/core';
import { UIRouter } from '@uirouter/angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { GenericCodeMaintenanceCommonController } from './genericCodeMaintenanceCommon.controller';

@Component({
	selector: 'tip-code-maintenance',
	templateUrl: './genericCodeMaintenance.html'
})
export class GenericCodeMaintenanceComponent extends GenericCodeMaintenanceCommonController implements OnInit{
	@Input() titleLabel: string;
    @Input() customTitleLabel: boolean = false;
	@Input() domain: CodeMaintenanceDomainInterface<any, any>;
	@Input() lang: Map<string, string>;
    @Input() ignoreAccessCheck: boolean = false;

    constructor(angularDataService: AngularDataService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("genericFormView", angularDataService, uiRouter, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit(this.domain);
        if (!this.ignoreAccessCheck) {
            this.setAccess();
        }
    }

}
