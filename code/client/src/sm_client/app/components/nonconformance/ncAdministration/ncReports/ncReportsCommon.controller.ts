// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

import {UIRouter} from '@uirouter/angular';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../baseComponent.controller';
import $log from 'hlog';
import { NcReportsDomain } from './ncReports.domain';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { hideModal } from 'src/sm_client/app/utils/htmlComponentUtils';




export class NcReportsCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    ncReportsService: any;
    domain: NcReportsDomain;
    supplierRestricted: any;

    constructor(name: string,ncReportsService: any, dataService: DataService, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, ncReportsDomain: NcReportsDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, null, tipSharedService);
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
                $log.info( 'Received: ', data );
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
        this.domain.tipDownloadFileComponent
            .downloadFileFromServer(this.domain.downloadParams);
    }
}

