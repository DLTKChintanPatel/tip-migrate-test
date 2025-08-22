// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { NcReportsDomain } from './ncReports.domain';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { hideModal } from 'src/sm_client/app/utils/htmlComponentUtils';

export class NcReportsCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    ncReportsService: any;
    domain: NcReportsDomain;
    supplierRestricted: any;

    constructor(name: string,ncReportsService: any, angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, ncReportsDomain: NcReportsDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, navigationService, null, tipSharedService);
        this.ncReportsService = ncReportsService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.supplierRestrictionObj = this.getSupplierRestrictionInformation();
        this.supplierRestricted = this.supplierRestrictionObj.supplierRestricted;
        this.domain = ncReportsDomain;
    }

    getDownloadOptions() {
        var options = [
            { 'value': 'PDF', 'text': this.vari[0].PDF_FILE },
            { 'value': 'EXCEL', 'text': this.vari[0].EXCEL_FILE }
        ];
        return options;
    }

    // downloadReport() {
    //     if (this.domain.downloadReportScope) {
    //         this.domain.downloadReportScope.downloadReport();
    //     }
    // }

    getNcTypes() {
        return new Promise((resolve,reject)=> {
            this.domain.activeNcTypes  = [];
            this.domain.allNcTypes = [];
            var params : BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.ncReportsService.getNcTypesForReport(params).subscribe(data => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    reject('');
                } else {
                    this.domain.activeNcTypes = data.activeNcTypes;
                    this.domain.allNcTypes = data.allNcTypes;
                    resolve('');
                }
            });
        });
    }

    downloadReport() {
        hideModal('#downloadCommentsModel');
        this.domain.downloadParams.fields.isReportTypePDF = this.domain.reportType.value == "PDF" ? true : false;
        this.domain.tipDownloadFileComponent
            .downloadFileFromServer(this.domain.downloadParams);
    }
    getNcStatus() {
        return [{'value': 'NEW', 'text':this.vari[0].NEW_MULTI_SELECT},{'value': 'SPR', 'text':this.vari[0].SPR_STATUS_MULTI_SELECT},{'value': 'WCA', 'text':this.vari[0].WCA_MULTI_SELECT},{'value': 'WPD', 'text':this.vari[0].WPD_MULTI_SELECT},{'value': 'WD', 'text':this.vari[0].WD_MULTI_SELECT},{'value': 'WA', 'text':this.vari[0].WA_MULTI_SELECT},{'value': 'WCL', 'text':this.vari[0].WCL_MULTI_SELECT},{'value': 'CLS', 'text':this.vari[0].CLS_MULTI_SELECT},{'value': 'VD', 'text':this.vari[0].VD_MULTI_SELECT}];
    }
}

