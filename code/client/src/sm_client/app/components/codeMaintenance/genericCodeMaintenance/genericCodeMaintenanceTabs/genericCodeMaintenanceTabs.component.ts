// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, Input } from '@angular/core';

@Component({
	selector: 'tip-code-maintenance-tabs',
	templateUrl: './genericCodeMaintenanceTabs.html'
  })
export class GenericCodeMaintenanceTabsComponent {
    @Input() domain: any = {};
	  @Input() lang: any;
    
    constructor() {
    }
}
