'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {ExportLicenseDomain} from './exportLicense.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { ExportLicenseService } from './exportLicense.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import * as lodash from 'lodash';
import { ExportLicenseCommonController } from './exportLicenseCommon.controller';
import { ExportLicenseUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/exportLicenseUpdateRequestDTO.model';
import { AcExportLicense } from 'src/sm_client/app/common/dataservice/domain/acExportLicense.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from '../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from '../tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from '../tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
	selector: 'export-license',
    templateUrl: './exportLicense.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ]
  })
export class ExportLicense extends ExportLicenseCommonController implements OnInit, OnDestroy{
    exportLicenseService: ExportLicenseService;
    messageDialogBoxService: MessageDialogBoxService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ExportLicenseDomain;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(exportLicenseService: ExportLicenseService, exportLicenseDomain: ExportLicenseDomain, tipSharedService: TipSharedService) {
        super("exportLicense", exportLicenseDomain, tipSharedService, exportLicenseService);
        this.exportLicenseService = exportLicenseService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = exportLicenseDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        // Removed UI-Router reference - replaced with NavigationService
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].EXPORT_LICENSE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(true);
                }
            });
    }

    deleteSelectedRecord() {
        this.deleteOrReactivateSelectedRecord(false);
    }
    
    deleteOrReactivateSelectedRecord(isReactivating: boolean) {
        let record: AcExportLicense = lodash.cloneDeep(this.domain.currentSelectedRecord);
        this.convertDataForServer(record);
        let params: ExportLicenseUpdateRequestDTO = {
            "exportLicenseRecord":    record,
            "exportLicenseRelations": this.domain.exportLicenseRelations,
            "loginId":                this.userData.loginId,
            "isNew":                  record.acExportLicensePk == 0 ? true : false,
            "isDeleting":             !isReactivating,
            "isReactivate":           isReactivating,
            "isCommentUpdating":      this.domain.memoTextEdited,
            "commentText":            this.domain.memoText
        };
        this.exportLicenseService.saveUpdateExportLicenseData(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    warningMessage = warningMessage.replace("%1%", this.vari[0].EXPORT_LICENSE);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.headerButtonRowComponent.removeFromGrid();
                }
            });
    }
}// Missing CommonModule export
