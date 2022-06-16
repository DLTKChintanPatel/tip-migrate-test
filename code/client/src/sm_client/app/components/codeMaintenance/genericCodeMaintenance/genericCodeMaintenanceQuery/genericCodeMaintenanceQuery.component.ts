// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, Input, Output, EventEmitter} from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceCommonController } from '../genericCodeMaintenanceCommon.controller';

@Component({
	selector: 'tip-code-maintenance-query',
	templateUrl: './genericCodeMaintenanceQuery.html'
  })
export class GenericCodeMaintenanceQueryComponent extends GenericCodeMaintenanceCommonController implements OnInit, OnDestroy {
    @Input() domain: any = {};
	@Input() lang: any;
	@Input() buIndependent: boolean = false;
    
    @Output() onQuery = new EventEmitter();

    dataService: DataService;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;

    constructor(dataService: DataService, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("codeMaintenanceQuery", dataService, messageDialogBoxService, uiRouter, rootScope);
        
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit(this.domain);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryClicked() {
        this.onQuery.emit();
    }
}
