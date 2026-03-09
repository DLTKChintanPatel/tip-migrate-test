'use strict';

import { Component, Input, OnInit, ChangeDetectionStrategy, input, output, isSignal, WritableSignal } from '@angular/core';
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

    // Handle both signal-based and plain object queryData
    onQueryDataChange(property: string, event: any) {
        if (isSignal(this.domain.queryData) && typeof (this.domain.queryData as any).update === 'function') {
            (this.domain.queryData as any).update(q => ({...q, [property]: event.value}));
        } else {
            this.domain.queryData[property] = event.value;
        }
    }

    // Get queryData value - handles both signals and plain objects
    getQueryDataValue(property: string): any {
        if (isSignal(this.domain.queryData)) {
            return this.domain.queryData()[property];
        } else {
            return this.domain.queryData[property];
        }
    }
}
