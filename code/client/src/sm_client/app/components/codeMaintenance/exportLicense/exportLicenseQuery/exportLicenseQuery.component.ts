'use strict';
import { Component, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { ExportLicenseQueryService } from './exportLicenseQuery.service';
import {ExportLicenseDomain} from '../exportLicense.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { ExportLicenseCommonController } from '../exportLicenseCommon.controller';
import { ExportLicenseQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/exportLicenseQueryRequestDTO.model';
import * as lodash from 'lodash';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
	selector: 'export-license-query',
	templateUrl: './exportLicenseQuery.html',
    standalone: true,
    imports: [
    CommonModule,
    GenericCodeMaintenanceComponent,
    TipDateFieldModule,
    FormsModule,
    GenericCodeMaintenanceQueryComponent,
    GenericCodeMaintenanceQueryButtonRowComponent,
    TipTrimSpaceModule,
    TipAttributeDirectivesModule, 
    DxCheckBoxModule
  ]
  })
export class ExportLicenseQuery extends ExportLicenseCommonController {
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    vari: any[];
    domain: ExportLicenseDomain;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    siteCodeList: string[];

    constructor(private exportLicenseQueryService: ExportLicenseQueryService, exportLicenseDomain: ExportLicenseDomain, tipSharedService: TipSharedService, router: Router) {
        super("exportLicenseQuery", exportLicenseDomain, tipSharedService, exportLicenseQueryService, router);
        
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = exportLicenseDomain;
        // Removed UI-Router reference - replaced with NavigationService
        this.vari = this.angularDataService.languageObject;
        this.siteCodeList = [];
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        // TODO: Fix hlog usage - $log.info( 'query' );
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
                // TODO: Fix hlog usage - $log.info( 'exportLicenseList: ', data );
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
