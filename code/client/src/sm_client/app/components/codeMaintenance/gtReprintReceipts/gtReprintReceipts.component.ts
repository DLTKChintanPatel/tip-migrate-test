'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {GtReprintReceiptsService} from './gtReprintReceipts.service';
import BaseComponentController from '../../baseComponent.controller';
import { GtReprintReceiptsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtReprintReceiptsRequestDTO.model';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'gt-reprint-receipts',
    templateUrl: './gtReprintReceipts.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipDownloadFileComponent,
        LoginIdFindFormComponent,
        AssetNumberFindFormComponent,
        LoginIdFindFormModule,
        LanguageOptionsComponent,
        TipAttributeDirectivesModule
    ]
})
export class GtReprintReceipts extends BaseComponentController implements OnInit, OnDestroy{
    findFormLoaded: {
        loginId?: boolean;
        assetNumber?: boolean;
    } = {};
    record: QueryValues = {};
    reportType: ReportType = {};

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
    
    constructor(private gtReprintReceiptsService: GtReprintReceiptsService, angularDataService: AngularDataService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("gtReprintReceipts", angularDataService, navigationService, null, tipSharedService, router);
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        this.reportType = { 'value': 'PDF', 'text': '{{vm.vari[0].PDF_FILE}}' };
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
            showModal('#downloadCommentsModel');
        }
    }

    triggerReport() {
         showModal('#downloadCommentsModel');
    }

    downloadReport() {
        hideModal('#downloadCommentsModel');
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
            "businessUnit": this.userData.businessUnit,
            "isReportTypePDF":  this.reportType.value == "EXCEL" ? false : true
        };
        return params;
    }

    getDownloadOptions() {
        var options = [
            { 'value': 'PDF', 'text': this.vari[0].PDF_FILE },
            { 'value': 'EXCEL', 'text': this.vari[0].EXCEL_FILE }
        ];
        return options;
    }

    trackTabBy(obj: any) {
		return obj.value;
	}
}

export type ReportType = {
    value?: string,
    text?: string
}

interface QueryValues{
    gtype?: string;
    transaction?: string;
    reportOption?: string;
    showSqlQuery?: boolean;
    loginId?: string;
    toolNum?: string;
}
