// LINT_TAG CC5132817FCE528963A943FB176992C8CF396AB85E20334BBD5972C1EDBFFBE9
'use strict';
import $log from 'hlog';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TraceableConfigurationDomain } from './traceableConfiguration.domain';
import { TraceableConfigurationService } from './traceableConfiguration.service';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { TraceableConfigurationCommonController } from './traceableConfigurationCommon';
import { TipDownloadFileComponent } from '../tipBasicComponents/tip-download-file/tip-download-file.component';
import { DOMAIN_EVENT_TYPES } from '../common/enums-angular';

@Component({
    selector: 'traceable-configuration',
    templateUrl: './traceableConfiguration.html'
})
export class TraceableConfiguration extends TraceableConfigurationCommonController implements OnInit, OnDestroy, AfterViewInit {
    partNumberMRUValues: any;
    clockStatePromise: any;
    processReport: any;
    disableLimitInput: boolean;
    disableDeviceHistoryReportOpt: boolean;
    tcTabUrlMap: Map<string, string>;
    warningMessage: string;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;

    constructor(public domain: TraceableConfigurationDomain, public traceableConfigurationService: TraceableConfigurationService, public tipSharedService: TipSharedService) {
        super("traceableconfiguration", domain, traceableConfigurationService, tipSharedService);
        this.tcTabUrlMap = new Map();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.clear();
        this.getSnPwadmin();
        if (!this.vari) {
            this.initLanguage();
        }

        this.domain.reportTypeList = [];
        this.getReportTypeList();
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");

        this.domain.allAttachmentBarSettings = [];
        this.domain.isShopFloorTc = (this.tipSharedService.stateInfoService.getCurrentState().includes('shopfloorexecution'));
        this.updateTcTabUrls(this.domain.isShopFloorTc);
        this.imSetup = null;
        this.findFormLoaded = {};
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

    createNewTC(): void {
        if(!this.tipSharedService.stateInfoService.getCurrentState().includes("tcdetail")) {
            this.uiRouter.stateService.go("app.traceableconfiguration.tcdetail");
        }
        this.domain.creatingNewRecord = true;
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.CREATE_RECORD);
    }

    showAuditTrail(): void {
        this.domain.dispatchEvent("SHOW_AUDIT_TRAIL");
    }

    // Navigation
    prevRecord(): void {
        if (this.allowPrev()) {
            this.domain.currentRecordIndex--;
            this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
        }
    }

    nextRecord(): void {
        if (this.allowNext()) {
            this.domain.currentRecordIndex++;
            this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
        }
    }

    firstRecord(): void {
        if (this.allowPrev()) {
            this.domain.currentRecordIndex = 0;
            this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
        }
    }

    lastRecord(): void {
        if (this.allowNext()) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
        }
    }

    allowPrev(): boolean {
        return this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0;
    }

    allowNext(): boolean {
        return this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1;
    }

}     