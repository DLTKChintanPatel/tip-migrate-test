'use strict';

import { Component, Input, OnInit, ChangeDetectionStrategy, input, output } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from '../../../../../services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { GenericCodeMaintenanceCommonController } from '../../genericCodeMaintenanceCommon.controller';

@Component({
	selector: 'tip-code-maintenance-query-button-row',
	templateUrl: './genericCodeMaintenanceQueryButtonRow.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class GenericCodeMaintenanceQueryButtonRowComponent extends GenericCodeMaintenanceCommonController implements OnInit {
    @Input() domain: CodeMaintenanceDomainInterface<any, any>;
	lang = input.required<Map<string, string>>();
    showActiveCheckBox = input<boolean>(true);
    showChildQueryCheckBox = input<boolean>(true);

    onQuery = output<void>();

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("genericQueryButtonRowFormView", angularDataService, navigationService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit(this.domain);
    }

    queryClicked() {
        this.onQuery.emit();
    }

    // TODO: use signals only, after migrating all code maintenance components to signals
    onQueryDataChange(property: string, event: any) {
        if (this.domain.queryDataSignal) {
            this.domain.queryDataSignal.update(q => ({ ...q, [property]: event.value }));
        } else {
            this.domain.queryData[property] = event.value;
        }
    }
}
