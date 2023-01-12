'use strict';
import $log from 'hlog';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { ExportLicenseQueryService } from './exportLicenseQuery.service';
import {ExportLicenseDomain} from '../exportLicense.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceQueryComponent } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { ExportLicenseCommonController } from '../exportLicenseCommon.controller';
import { ExportLicenseQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/exportLicenseQueryRequestDTO.model';
import lodash from 'lodash';

@Component({
	selector: 'export-license-query',
	templateUrl: './exportLicenseQuery.html'
  })
export class ExportLicenseQuery extends ExportLicenseCommonController implements OnInit, OnDestroy {
    dataService: DataService;
    messageDialogBoxService: MessageDialogBoxService;
    vari: any[];
    domain: ExportLicenseDomain;
    uiRouter: UIRouter;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    siteCodeList: string[];

    constructor(private exportLicenseQueryService: ExportLicenseQueryService, dataService: DataService, 
        exportLicenseDomain: ExportLicenseDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("exportLicenseQuery", dataService, uiRouter, exportLicenseDomain, tipSharedService, messageDialogBoxService, exportLicenseQueryService);
        
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain = exportLicenseDomain;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
        this.siteCodeList = [];
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        $log.info( 'query' );
        let queryDataCopy = lodash.cloneDeep(this.domain.queryData);
        this.convertDataForServer(queryDataCopy);
        let params: ExportLicenseQueryRequestDTO = {
            "exportLicense":          queryDataCopy.exportLicense,
            "exportLicenseDesc":      queryDataCopy.exportLicenseDesc,
            "exportAgency":           queryDataCopy.exportAgency,
            "exportDestCountry":      queryDataCopy.exportDestCountry,
            "exportDatePreparedFrom": queryDataCopy.exportDatePreparedFrom,
            "exportDatePreparedTo":   queryDataCopy.exportDatePreparedTo,
            "exportDateValidTo":      queryDataCopy.exportDateValidTo,
            "exportDateValidFrom":    queryDataCopy.exportDateValidFrom,
            "exportType":             queryDataCopy.exportType,
            "pmddtcCode":             queryDataCopy.pmddtcCode,
            "RStatus":                queryDataCopy.active == true ? "A" : "I",
            "businessUnit":           this.userData.businessUnit,
            "includeChildBU":         queryDataCopy.usingChildren,
            "exportClassificationUs": queryDataCopy.exportClassificationUs,
            "exportClassificationUk": queryDataCopy.exportClassificationUk
        };

        this.exportLicenseQueryService.getExportLicenseQueryResult(params)
            .subscribe( data => {
                $log.info( 'exportLicenseList: ', data );
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    for (let exportLicense of data.exportLicenseList) {
                        this.convertDataForUI(exportLicense);
                    }
                    this.domain.originalGridData = data.exportLicenseList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.record = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }
}
