import { RouterModule, Router } from '@angular/router';
'use strict';
import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, ViewChild, signal, computed, effect, ChangeDetectorRef, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from '../../services/navigation.service';
import {GtProcessService} from './gtProcess.service';
import {GtProcessDomain} from './gtProcess.domain';
import { AngularDataService } from '../../common/dataservice/angularDataService.service';
import $log from 'hlog';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';
import { GtProcessCommonController } from './gtProcessCommon.controller';
import { TipDownloadFileComponent } from '../tipBasicComponents/tip-download-file/tip-download-file.component';
import { GridHelper } from '../tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from '../tipBasicComponents/grid/grid.component';
import { TipEmailReportComponent } from '../tipBasicComponents/tip-email-report/tip-email-report.component';
import { TipNavigationBarComponent, TipNavigationEvent } from '../tipBasicComponents/tip-nav-bar/tip-nav-bar.component';
import { NotificationService } from '../../common/notification/notification.service';
import { objectIsEmpty } from '../../utils/objectUtils';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'gt-process',
    templateUrl: './gtProcess.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        RouterModule,
        GridComponent,
        FormsModule,
        TipDownloadFileComponent,
        TipEmailReportComponent,
        TipAttributeDirectivesModule,
        TipNavigationBarComponent
    ]
})
export class GtProcess extends GtProcessCommonController implements OnInit, OnDestroy, AfterViewInit{
    angularDataService: AngularDataService;
    domain: GtProcessDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    gtPreviewCritGridComponent = viewChild<GridComponent>('gtPreviewCritGrid');
    procedureListGridComponent = viewChild<GridComponent>('procedureListGrid')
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

    // Navigation handler (REQUIRED for tip-nav-bar onNavigation event)
    navigateGtRecord(event: TipNavigationEvent): void {
        this.selectGtGridRow(event);
    }

    selectGtGridRow(event: TipNavigationEvent): void {
        if (event.index > -1) {
            this.domain.currentGtRecordIndex = event.index;
            this.setRecord(event.record); // Use the record provided by tip-nav-bar
        }
    }

    setRecord(record: any): void {
        if (record) {
            this.domain.gtSelectRow.set(record);
            this.updateGtProcessData();
        }
    }

    // Navigation button visibility (REQUIRED for tip-nav-bar *ngIf)
    areNavigationButtonsHidden(): boolean {
        return this.tipSharedService.stateInfoService.getCurrentState() == '/app/gtprocess/gtprocesslist';
    }

    // Update existing method or add if missing
    updateGtProcessData(): void {
        // Implement logic to update GT process data when record changes
        // This should include any tab-specific data loading, validation, etc.
        if (this.domain.gtSelectRow()) {
            // Load detailed data using the common controller method
            this.loadGtProcessData();
            // Note: The GT_PROCESS_CHANGED event is dispatched from loadGtProcessData()
        }
    }

    activate () {
        $log.info( "GtProcessStateController activate" );
        super.activate();
    }

    trackByFn(index, item) {
        return item.id;
    }

    isReverseEnabled() {
        return !objectIsEmpty(this.domain.gtSelectRow()) && !this.domain.recordEdited() && this.domain.gtSelectRow().inspStatus != 'W' && !this.domain.viewOnlyUser() && !this.domain.lockedByOther();
   }


    isEditingRecord(): boolean {
        return this.domain.recordEdited() || false;
    }
}
