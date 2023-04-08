// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import {GtProcessService} from './gtProcess.service';
import {GtProcessDomain} from './gtProcess.domain';
import DataService from '../../common/dataservice/dataService';
import $log from 'hlog';
import { MessageDialogBoxAngularService } from '../messageDialogBoxAngular/messageDialogBoxAngular.service';
import { GtProcessCommonController } from './gtProcessCommon.controller';
import { TipDownloadFileComponent } from '../tipBasicComponents/tip-download-file/tip-download-file.component';
import { GridHelper } from '../tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from '../tipBasicComponents/grid/grid.component';
import { TipEmailReportComponent } from '../tipBasicComponents/tip-email-report/tip-email-report.component';
import { NotificationService } from '../../common/notification/notification.svc';

@Component({
	selector: 'gt-process',
    templateUrl: './gtProcess.html'
  })
export class GtProcess extends GtProcessCommonController implements OnInit, OnDestroy, AfterViewInit{
    dataService: DataService;
    vari: any[];
    domain: GtProcessDomain;
    messageDialogBoxService: MessageDialogBoxAngularService;
    uiRouter: UIRouter;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild('procedureListGrid') procedureListGridComponent: GridComponent;
    @ViewChild('gtPreviewCritGrid') gtPreviewCritGridComponent: GridComponent;
    @ViewChild(TipEmailReportComponent) tipEmailReportComponent: TipEmailReportComponent;
    constructor(gtProcessDomain: GtProcessDomain, tipSharedService: TipSharedService,public gtProcessService: GtProcessService, public notificationService: NotificationService) {
        super("gtProcess", tipSharedService.dataService, tipSharedService.uiRouter, tipSharedService, gtProcessService, gtProcessDomain, notificationService);
        this.domain = gtProcessDomain;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxAngularService;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() :void {
        this.domain.tipDownloadFileComponent = this.tipDownloadFileComponent;
        this.domain.tipEmailReportComponent = this.tipEmailReportComponent;
    }

    activate () {
        $log.info( "GtProcessStateController activate" );
        super.activate();
    }

    trackByFn(index, item) {
        return item.id;
    }
}
