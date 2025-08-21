// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from '../../services/navigation.service';
import {GtProcessService} from './gtProcess.service';
import {GtProcessDomain} from './gtProcess.domain';
import { AngularDataService } from '../../common/dataservice/angularDataService.service';
// TODO: Fix hlog import - import $log from "hlog";
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';
import { GtProcessCommonController } from './gtProcessCommon.controller';
import { TipDownloadFileComponent } from '../tipBasicComponents/tip-download-file/tip-download-file.component';
import { GridHelper } from '../tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from '../tipBasicComponents/grid/grid.component';
import { TipEmailReportComponent } from '../tipBasicComponents/tip-email-report/tip-email-report.component';
import { NotificationService } from '../../common/notification/notification.service';
import { objectIsEmpty } from '../../utils/objectUtils';

@Component({
	selector: 'gt-process',
    templateUrl: './gtProcess.html',
    standalone: false
  })
export class GtProcess extends GtProcessCommonController implements OnInit, OnDestroy, AfterViewInit{
    angularDataService: AngularDataService;
    vari: any[];
    domain: GtProcessDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild('procedureListGrid') procedureListGridComponent: GridComponent;
    @ViewChild('gtPreviewCritGrid') gtPreviewCritGridComponent: GridComponent;
    @ViewChild(TipEmailReportComponent) tipEmailReportComponent: TipEmailReportComponent;
    constructor(gtProcessDomain: GtProcessDomain, tipSharedService: TipSharedService,public gtProcessService: GtProcessService, public notificationService: NotificationService) {
        super("gtProcess", tipSharedService.angularDataService, tipSharedService.navigationService, tipSharedService, gtProcessService, gtProcessDomain, notificationService);
        this.domain = gtProcessDomain;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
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
        // TODO: Fix hlog usage - $log.info( "GtProcessStateController activate" );
        super.activate();
    }

    trackByFn(index, item) {
        return item.id;
    }

    isReverseEnabled() {
        return !objectIsEmpty(this.domain.gtSelectRow) && !this.domain.recordEdited && this.domain.gtSelectRow.inspStatus != 'W' && !this.domain.viewOnlyUser;
    }
}
