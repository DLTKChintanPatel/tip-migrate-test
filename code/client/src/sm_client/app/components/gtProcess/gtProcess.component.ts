import { RouterModule, Router } from '@angular/router';
'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from '../../services/navigation.service';
import {GtProcessService} from './gtProcess.service';
import {GtProcessDomain} from './gtProcess.domain';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';
import { GtProcessCommonController } from './gtProcessCommon.controller';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipEmailReportComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-email-report/tip-email-report.component';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'gt-process',
    templateUrl: './gtProcess.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        GridComponent,
        FormsModule,
        TipDownloadFileComponent,
        TipEmailReportComponent,
        TipAttributeDirectivesModule
    ]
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
    constructor(gtProcessDomain: GtProcessDomain, tipSharedService: TipSharedService,public gtProcessService: GtProcessService, public notificationService: NotificationService, router: Router) {
        super("gtProcess", tipSharedService.angularDataService, tipSharedService.navigationService, tipSharedService, gtProcessService, gtProcessDomain, notificationService, router);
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
