import { Router, RouterModule } from '@angular/router';
'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TraceableConfigurationDomain } from './traceableConfiguration.domain';
import { TraceableConfigurationService } from './traceableConfiguration.service';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { TraceableConfigurationCommonController } from './traceableConfigurationCommon';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';

@Component({
	selector: 'traceable-configuration',
    templateUrl: './traceableConfiguration.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        TipDownloadFileComponent
    ],  })
export class TraceableConfiguration extends TraceableConfigurationCommonController implements OnInit,OnDestroy,AfterViewInit {

    partNumberMRUValues: any;
    clockStatePromise: any;
    
    processReport: any;
    disableLimitInput: boolean;
    disableDeviceHistoryReportOpt: boolean;
    tcTabUrlMap: Map<string, string>;
    
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    warningMessage: string;
    constructor(public domain: TraceableConfigurationDomain, public traceableConfigurationService: TraceableConfigurationService, public tipSharedService: TipSharedService, protected router: Router) {
        super( "traceableconfiguration", domain, traceableConfigurationService, tipSharedService, router );
        this.tcTabUrlMap =  new Map();
        this.updateTcTabUrls();
       
    }
    ngOnInit(): void {
        super.onInit();

        this.domain.allAttachmentBarSettings = [];

        if ( !this.vari ) {
            this.initLanguage();
        }

        // if (this.tipSharedService.stateInfoService.getCurrentState().includes("app.shopfloorexecution.sfetraceableconfiguration.sfetclist")) {
        //     showFirstPane("ShopFloorSplitter");
        // }

        this.domain.isShopFloorTc = ( this.tipSharedService.stateInfoService.getCurrentState().includes( 'shopfloorexecution' ) );
        this.updateTcTabUrls(this.domain.isShopFloorTc);
        this.imSetup = null;

        this.domain.reportTypeList = [];
        this.findFormLoaded = {};
        this.getReportTypeList();
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");

    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.domain.tipDownloadFileComponent = this.tipDownloadFileComponent;
    }

    updateTcTabUrls(fromSfe: boolean = false): void {
        this.tcTabUrlMap.set("tcList", fromSfe ? "app.shopfloorexecution.sfetraceableconfiguration.sfetclist" : "app.traceableconfiguration.tclist"); 
        this.tcTabUrlMap.set("tcDetails", fromSfe ? "app.shopfloorexecution.sfetraceableconfiguration.sfetcdetail" : "app.traceableconfiguration.tcdetail"); 
    }

    navigateToTab(tabKey: string): void {
        const stateUrl = this.tcTabUrlMap.get(tabKey);
        if (stateUrl) {
            this.router.navigate([this.navigationService.getRouteForState(stateUrl)]);
        }
    }
   
}     // Missing CommonModule export
