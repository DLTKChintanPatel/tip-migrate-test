// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import {GtProcessService} from './gtProcess.service';
import {GtProcessDomain} from './gtProcess.domain';
import DataService from '../../common/dataservice/dataService';
import $log from 'hlog';
import { MessageDialogBoxAngularService } from '../messageDialogBoxAngular/messageDialogBoxAngular.service';
import { GtProcessCommonController } from './gtProcessCommon.controller';

@Component({
	selector: 'gt-process',
    templateUrl: './gtProcess.html'
  })
export class GtProcess extends GtProcessCommonController implements OnInit, OnDestroy{
    dataService: DataService;
    vari: any[];
    domain: GtProcessDomain;
    messageDialogBoxService: MessageDialogBoxAngularService;
    uiRouter: UIRouter;

    constructor(gtProcessDomain: GtProcessDomain, tipSharedService: TipSharedService,public gtProcessService: GtProcessService) {
        super("gtProcess", tipSharedService.dataService, tipSharedService.uiRouter, tipSharedService, gtProcessService);
        this.domain = gtProcessDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate () {
        $log.info( "GtProcessStateController activate" );
        super.activate();
    }

    trackByFn(index, item) {
        return item.id;
    }
}
