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

   

  triggerShelfLifeUpdateFromTcDetail(snUpperLevel) {
        this.loadGtLocationList();
        this.clearFieldsForShelfLifeUpdateModal();
        this.workOrderListForShelfLifeUpdateModal.push(snUpperLevel.workOrder);
        this.triggerShelfLifeUpdate(snUpperLevel);
    }

    

   


    

  

   

    getReportTypeList() {
        this.dataService.getSnProcReportTypeList().then(data => {
            this.domain.test = data.data.reportTypeList;
            if (!data.message) {
                for (let i = 0; data.data.reportTypeList && i < data.data.reportTypeList.length; i++) {
                    this.domain.reportTypeList.push(data.data.reportTypeList[i].snRptType);
                }
            }
        });
    }

    allowPrintReport() {
        return this.domain.tcSelectedRow ? true : false;
    }

    openReportModal() {
        this.processReport = {
            'reportType':             'configManagement',
            'includeNcs':             false,
            'generateLabelFiles':     false,
            'includeComments':        false,
            'includeCustomSerialNum': false,
            'includePartDesc':        true,
            'includeImageHeader':     true,
            'reportOptionConfig':     'byChain',
            'reportOptionDevice':     'byHistory',
            'levelLimit':             10,
            'limitNoOfLvls':          false
        };
        this.disableLimitInput = true;
        this.reportTypeChanged();
        if (this.domain.tcSelectedRow) {
            this.initializeUpperLvlValuesForReport();
        }
        //TODO
        //angular.element('#processReport').modal('show');
    }

   

    initializeUpperLvlValuesForReport() {
        this.processReport.serialNumber = this.domain.tcSelectedRow.ulSerialNumber ? this.domain.tcSelectedRow.ulSerialNumber : "";
        this.processReport.partNumber = this.domain.tcSelectedRow.ulPartNumber ? this.domain.tcSelectedRow.ulPartNumber : "";
        this.processReport.lotCode = this.domain.tcSelectedRow.ulLotCode ? this.domain.tcSelectedRow.ulLotCode : "";
        this.processReport.heatCode = this.domain.tcSelectedRow.ulHeatCode ? this.domain.tcSelectedRow.ulHeatCode : "";
        this.processReport.dateCode = this.domain.tcSelectedRow.ulDateCode ? this.domain.tcSelectedRow.ulDateCode : "";
        this.processReport.traceCode = this.domain.tcSelectedRow.ulTraceCode ? this.domain.tcSelectedRow.ulTraceCode : "";
        this.processReport.workOrder = this.domain.tcSelectedRow.workOrder ? this.domain.tcSelectedRow.workOrder : "";
    }

    downloadReport() {
        let params = this.prepParamsForReport();
        this.traceableConfigurationService.getValidationResultForUpplorLevel(params).subscribe( data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
              this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (this.validateReportRequestData()) {
                    this.domain.tipDownloadFileComponent.downloadFileFromServer({method:'POST',name:'tc/getConfigurationOrHistoryReport', fields: this.prepParamsForReport()});
                }
            }
        });
        return;
    }

    

    


   
    loadGtLocationList() {
        if (!this.domain.gtLocationList || this.domain.gtLocationList.length == 0) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "status":       "A",
            };
            this.dataService.listStockRoomLocation(params)
                .then(data => {
                    data = data.data;
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.gtLocationList = data.gtLocationList;
                        this.domain.gtLocationList.unshift({});
                        this.gtLocationList = lodash.cloneDeep(data.gtLocationList);
                    }
                });
        }
    }


   
}


