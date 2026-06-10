'use strict';
import { BinLocationCommonController } from '../BinLocationCommon.controller';
import { Component, OnDestroy, OnInit, signal, ChangeDetectionStrategy } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BinLocationQueryService } from './binLocationQuery.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { BinLocationDomain } from '../binLocation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'bin-location-query',
	templateUrl: './binLocationQuery.html',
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
export class BinLocationQuery extends BinLocationCommonController implements OnInit, OnDestroy {
    binLocationQueryService: BinLocationQueryService;
    domain: BinLocationDomain;
    messageDialogBoxService: MessageDialogBoxService;

    // Signal properties
    queryData = signal<any>({
        binLocationCode: '',
        binLocationCodeDesc: '',
        usingChildren: false
    });
    active = signal<boolean>(true);

    constructor(binLocationQueryService: BinLocationQueryService , angularDataService: AngularDataService, binLocationDomain: BinLocationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {

        super("binLocationQuery",angularDataService, navigationService, binLocationDomain, tipSharedService, router);
        this.binLocationQueryService = binLocationQueryService;
        this.domain = binLocationDomain;
        this.messageDialogBoxService = messageDialogBoxService;

        this.subscribeToEventQueueService(tipSharedService.appDomain,  'RECORD_CHANGED', ()=> {
            // TODO: Fix hlog usage - $log.info( 'recordChanged' );
        } );
    }

    ngOnInit(): void {
        super.onInit();
        // Initialize signals from domain
        this.queryData.set(this.domain.queryData || {
            binLocationCode: '',
            binLocationCodeDesc: '',
            usingChildren: false
        });
        this.active.set(this.domain.active !== undefined ? this.domain.active : true);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        // Reset signals to default values
        this.queryData.set({
            binLocationCode: '',
            binLocationCodeDesc: '',
            usingChildren: false
        });
        this.active.set(true);

        // Sync with domain
        this.domain.queryData = this.queryData();
        this.domain.active = this.active();
    }

    // Helper function to update query data properties
    updateQueryDataProperty(property: string, value: any): void {
        this.queryData.update(q => {
            q[property] = value;
            return q;
        });
    }

    // Update active status
    updateActiveStatus(value: boolean): void {
        this.active.set(value);
    }

    // Generic update function for query data
    onQueryDataChange(property: string, event: any, isCheckbox: boolean = false): void {
        if (isCheckbox) {
            this.updateQueryDataProperty(property, event.value);
        } else {
            this.updateQueryDataProperty(property, event);
        }
    }

    queryDataClicked() {
        // Sync signals to domain before API call
        this.domain.queryData = this.queryData();
        this.domain.active = this.active();

        let params = {
            "binLocationCode":     this.queryData().binLocationCode,
            "binLocationCodeDesc": this.queryData().binLocationCodeDesc,
            "rStatus":             this.active() == true ? "A" : "I",
            "businessUnit":        this.userData.businessUnit,
            "queryLbu":            this.queryData().usingChildren
        };
        this.binLocationQueryService.getBinLocationList( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {});
                } else {
                    this.domain.originalGridData.set(data.binRecordList);
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord.set({});
                    this.domain.createMapSource();
                    this.navToListTab();
                }
            } );
    }
}

