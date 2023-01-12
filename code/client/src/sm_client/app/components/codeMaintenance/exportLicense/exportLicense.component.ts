'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import DataService from '../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import {ExportLicenseDomain} from './exportLicense.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { ExportLicenseService } from './exportLicense.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import lodash from 'lodash';
import { ExportLicenseCommonController } from './exportLicenseCommon.controller';
import { ExportLicenseUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/exportLicenseUpdateRequestDTO.model';
import { AcExportLicense } from 'src/sm_client/app/common/dataservice/domain/acExportLicense.model';

@Component({
	selector: 'export-license',
    templateUrl: './exportLicense.html'
  })
export class ExportLicense extends ExportLicenseCommonController implements OnInit, OnDestroy{
    exportLicenseService: ExportLicenseService;
    messageDialogBoxService: MessageDialogBoxService;
    dataService: DataService;
    vari: any[];
    domain: ExportLicenseDomain;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(exportLicenseService: ExportLicenseService, dataService: DataService,
        exportLicenseDomain: ExportLicenseDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("exportLicense", dataService, uiRouter, exportLicenseDomain, tipSharedService, messageDialogBoxService, exportLicenseService);
        this.exportLicenseService = exportLicenseService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain = exportLicenseDomain;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;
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
}