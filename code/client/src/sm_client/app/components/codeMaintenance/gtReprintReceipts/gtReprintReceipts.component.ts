// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import {GtReprintReceiptsService} from './gtReprintReceipts.service';
import BaseComponentController from '../../baseComponent.controller';
import { GtReprintReceiptsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtReprintReceiptsRequestDTO.model';
import { TipDownloadFileComponent } from '../../tipBasicComponents/tip-download-file/tip-download-file.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from '../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from '../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';

@Component({
	selector: 'gt-reprint-receipts',
    templateUrl: './gtReprintReceipts.html'
  })
export class GtReprintReceipts extends BaseComponentController implements OnInit, OnDestroy{
    findFormLoaded: {
        loginId?: boolean;
        assetNumber?: boolean;
    } = {};
    record: QueryValues = {};

    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;

    loginIdFindFomComponent: LoginIdFindFormComponent;
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        if(element && this.findFormLoaded.loginId) {
            this.loginIdFindFomComponent = element;
            this.openLoginIdFindForm();
        }
    }

    assetNumberFindFormComponent: AssetNumberFindFormComponent;
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(element: AssetNumberFindFormComponent) {
        if(element && this.findFormLoaded.assetNumber) {
            this.assetNumberFindFormComponent = element;
           this.openAssetNumberFindForm(); 
        }
    }
    
    constructor(private gtReprintReceiptsService: GtReprintReceiptsService, dataService: DataService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("gtReprintReceipts", dataService, uiRouter, null, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        if (this.userData.gtData) {
            this.record.gtype = this.userData.gtData.gtype;
            this.record.transaction = "E";
            this.record.reportOption = "G";
            this.record.showSqlQuery = false;
            this.record.loginId = "";
            this.record.toolNum = "";
        }
    }

    openAssetNumberFindForm() {
        if (this.findFormLoaded.assetNumber) {
            this.assetNumberFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.assetNumber = true;
        }
    }

    assetNumberFindFormGridClickOK(data: AssetNumberFindFormResponseType) {
        if (data.selectedRows && data.selectedRows.length > 0) {
            this.record.toolNum = data.selectedRows[0].toolNum;
        }
    }

    openLoginIdFindForm() {
        if(this.findFormLoaded.loginId) {
            this.loginIdFindFomComponent.showFindForm();
        } else {
            this.findFormLoaded.loginId = true;
        }
    }

    loginIdFindFormGridClickOK(data: LoginIdFindFormEvent) {
        if (data.length > 0) {
            this.record.loginId = data[0].loginId;
        }
    }

    onKeyUp(event) {
        if(event.key == "Enter") {
            this.downloadReport();
        }
    }

    downloadReport() {
        this.tipDownloadFileComponent.downloadFileFromServer({method: "POST", name: 'gt/gtReprintReceipts', fields: this.prepParamsForReport()});
    }

    prepParamsForReport() {
        let params: GtReprintReceiptsRequestDTO = {
            "toolNum":      this.record.toolNum || "",
            "loginId":      this.record.loginId || "",
            "gtype":        this.record.gtype,
            "transaction":  this.record.transaction,
            "reportOption": this.record.reportOption,
            "showSqlQuery": this.record.showSqlQuery,
            "businessUnit": this.userData.businessUnit
        };
        return params;
    }

}

interface QueryValues{
    gtype?: string;
    transaction?: string;
    reportOption?: string;
    showSqlQuery?: boolean;
    loginId?: string;
    toolNum?: string;
}
