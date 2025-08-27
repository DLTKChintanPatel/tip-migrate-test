// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, Input, Output, EventEmitter, Inject, OnInit} from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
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
    ]
})
export class GenericCodeMaintenanceQueryButtonRowComponent extends GenericCodeMaintenanceCommonController implements OnInit {
    @Input() domain: CodeMaintenanceDomainInterface<any, any>;
	@Input() lang: Map<string, string>;
    @Input() showActiveCheckBox: boolean = true;
    @Input() showChildQueryCheckBox: boolean = true;
    
    @Output() onQuery = new EventEmitter();

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("genericQueryButtonRowFormView", angularDataService, navigationService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit(this.domain);
    }

    queryClicked() {
        this.onQuery.emit();
    }
}
