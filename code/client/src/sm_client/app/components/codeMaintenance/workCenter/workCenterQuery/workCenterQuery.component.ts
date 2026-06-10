'use strict';
import { Component, OnDestroy, OnInit, ChangeDetectionStrategy, signal, ChangeDetectorRef } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { WorkCenterDomain } from '../workCenter.domain';
import { WorkCenterCommonController } from '../workCenterCommon.controller';
import { WorkCenterQueryService } from './workCenterQuery.service';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'work-center-query',
    templateUrl: './workCenterQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class WorkCenterQuery extends WorkCenterCommonController implements OnInit, OnDestroy {
    // Signal properties
    workCenterMRUValues = signal<any[]>([]);

    // Non-signal properties
    workCenterQueryService: WorkCenterQueryService;
    dataSerice: AngularDataService;
    domain: WorkCenterDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    constructor(
        workCenterQueryService: WorkCenterQueryService,
        angularDataService: AngularDataService,
        workCenterDomain: WorkCenterDomain,
        messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService,
        tipSharedService: TipSharedService,
        router: Router,
        private readonly cdr: ChangeDetectorRef
    ) {
        super('workCenterQuery', angularDataService, navigationService, workCenterDomain, tipSharedService, router);
        this.workCenterQueryService = workCenterQueryService;
        this.angularDataService = angularDataService;
        this.domain = workCenterDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;

        this.workCenterMRUValues.set(this.angularDataService.getMRUList("workCenterMRU"));
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    // Helper methods for updating query data
    onQueryDataChange(property: string, value: any): void {
        this.domain.queryData = {
            ...this.domain.queryData,
            [property]: value
        };
    }

    updateActiveStatus(value: boolean): void {
        this.domain.active = value;
    }

    updateUsingChildren(value: boolean): void {
        this.domain.queryData = {
            ...this.domain.queryData,
            usingChildren: value
        };
    }

    clearQuery() {
        this.domain.queryData = {
            usingChildren: false,
            workCenter: null,
            wcDesc: null,
        };
        this.domain.active = true;
    }

    queryData() {
        if (this.domain.queryData.workCenter) {
            this.angularDataService.addMRUEntry('workCenterMRU', this.domain.queryData.workCenter);
        }
        let params = {
            "workCenter":   this.domain.queryData.workCenter,
            "description":  this.domain.queryData.wcDesc,
            "businessUnit": this.userData.businessUnit,
            "rStatus":      this.domain.active == true ? "A" : "I",
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.workCenterQueryService.findWorkCenterList( params ).toPromise()
            .then( data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.workCenterList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
                this.cdr.markForCheck();
            } );
    }
}