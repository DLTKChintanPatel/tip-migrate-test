// LINT_TAG CC5132817FCE528963A943FB176992C8CF396AB85E20334BBD5972C1EDBFFBE9
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import { showFirstPane } from '../splitter/splitter';
import { openPartNumberFindForm } from '../common/partNumberFindForm/partNumberFindForm.controller';
import { downloadFileFromServer } from '../common/downloadFile/downloadFile.controller';
import lodash from 'lodash';
import BaseComponentController from '../baseComponent.controller';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TraceableConfigurationDomain } from './traceableConfiguration.domain';
import { TraceableConfigurationService } from './traceableConfiguration.service';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { dateToFrmtDate, frmtDateToDate } from '../../utils/dateUtils';
import { isNullOrEmpty, isNullOrUndefined } from '../../utils/objectUtils';
import { TraceableConfigurationCommonController } from './traceableConfigurationCommon';
import { TipDownloadFileComponent } from '../tipBasicComponents/tip-download-file/tip-download-file.component';

@Component({
	selector: 'traceable-configuration',
    templateUrl: './traceableConfiguration.html'
  })
export class TraceableConfiguration extends TraceableConfigurationCommonController implements OnInit,OnDestroy,AfterViewInit {

    partNumberMRUValues: any;
    clockStatePromise: any;
    
    processReport: any;
    disableLimitInput: boolean;
    disableDeviceHistoryReportOpt: boolean;
    
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    warningMessage: string;
    constructor (public domain: TraceableConfigurationDomain, public traceableConfigurationService: TraceableConfigurationService , public tipSharedService: TipSharedService ) {
        super( "traceableconfiguration", domain, traceableConfigurationService, tipSharedService );

       
    }
    ngOnInit(): void {
        super.onInit();

        this.domain.allAttachmentBarSettings = [];

        if ( !this.vari ) {
            this.initLanguage();
        }

        if (this.tipSharedService.stateInfoService.getCurrentState().includes("app.shopfloorexecution.sfetraceableconfiguration.sfetclist")) {
            showFirstPane("ShopFloorSplitter");
        }

        this.domain.isShopFloorTc = ( this.tipSharedService.stateInfoService.getCurrentState().includes( 'shopfloorexecution' ) );
        this.imSetup = null;

        this.domain.reportTypeList = [];
        this.findFormLoaded = {};
        this.getReportTypeList();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");

    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.domain.tipDownloadFileComponent = this.tipDownloadFileComponent;
    }

   

 

    

   


    

  

   

   

    

    


   


   
}


