// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, Input, Output, EventEmitter} from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { GenericCodeMaintenanceCommonController } from '../genericCodeMaintenanceCommon.controller';

@Component({
	selector: 'tip-code-maintenance-query',
	templateUrl: './genericCodeMaintenanceQuery.html'
  })
export class GenericCodeMaintenanceQueryComponent extends GenericCodeMaintenanceCommonController implements OnInit {
    @Input() domain: any = {};
	@Input() lang: any;
    
    @Output() onQuery = new EventEmitter();

    dataService: DataService;
    uiRouter: UIRouter;

    constructor(dataService: DataService, uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("codeMaintenanceQuery", dataService, uiRouter, rootScope);
        
    }

    ngOnInit(): void {
        super.onInit(this.domain);
    }

    queryClicked() {
        this.onQuery.emit();
    }
}
