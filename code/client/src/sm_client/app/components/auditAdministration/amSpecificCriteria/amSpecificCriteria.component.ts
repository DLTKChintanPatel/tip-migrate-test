'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import DataService from '../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import {AmSpecificCriteriaDomain} from './amSpecificCriteria.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { AmSpecificCriteriaService } from './amSpecificCriteria.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AuditTypeFindFormComponent, AuditTypeFindFormEvent } from '../../common/findFormAngular/auditTypeFindForm/auditTypeFindForm.component';
import { LocationFindFormComponent, LocationFindFormEvent } from '../../common/findFormAngular/locationFindForm/locationFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from '../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from '../../common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { TipInfoDrilldownComponent } from '../../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import lodash from 'lodash';
import { AmCriteria } from 'src/sm_client/app/common/dataservice/domain/amCriteria.model';
import { AmSpecificCriteriaCommonController } from './amSpecificCriteriaCommon.controller';
import { DOMAIN_EVENT_TYPES } from '../../common/enums-angular';

@Component({
	selector: 'am-specific-criteria',
    templateUrl: './amSpecificCriteria.html'
  })
export class AmSpecificCriteria extends AmSpecificCriteriaCommonController implements OnInit, OnDestroy{
    dataService: DataService;
    vari: any[];
    domain: AmSpecificCriteriaDomain;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    @ViewChild(TipInfoDrilldownComponent) infoDrilldown: TipInfoDrilldownComponent;
	@ViewChild(AuditTypeFindFormComponent) auditTypeFindFormComponent: AuditTypeFindFormComponent;
	@ViewChild(LocationFindFormComponent) locationFindFormComponent: LocationFindFormComponent;
	@ViewChild(SupplierFindFormComponent) supplierFindFormComponent: SupplierFindFormComponent;
	@ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent: PartNumberFindFormComponent;

    constructor(private amSpecificCriteriaService: AmSpecificCriteriaService, dataService: DataService,
        amSpecificCriteriaDomain: AmSpecificCriteriaDomain, private messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("amSpecificCriteria", dataService, uiRouter, amSpecificCriteriaDomain, tipSharedService);
        this.domain = amSpecificCriteriaDomain;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.domain.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].SPECIFIC_CRITERIA);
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
       let record: AmCriteria = lodash.cloneDeep(this.domain.currentSelectedRecord);
       record.critDate = dateToFrmtDateDetailedWithoutAmPm( record.critDate);
        let params = {
            "amCriteria":     record,
            "businessUnit":   this.userData.businessUnit,
            "memoText":       this.domain.memoText,
            "memoTextEdited": this.domain.memoTextEdited,
            "isDeleting":     !isReactivating,
            "histReactivate": isReactivating ? "Y" : "N",
        };
        this.amSpecificCriteriaService.updateAmSpecificCriteria(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.headerButtonRowComponent.removeFromGrid();
                }
            });
    }

    validateSupplier() {
        if (this.domain.isNewRecord()) {
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes() {
        let params: SupplierNameRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "supplier":     this.domain.record.supplier
        };
        this.amSpecificCriteriaService.getSupplierName(params)
            .subscribe(data => {
                this.domain.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                if (this.domain.siteCodeList && this.domain.currentSelectedRecord.siteCode && this.domain.siteCodeList.indexOf(this.domain.currentSelectedRecord.siteCode) < 0) {
                    this.domain.currentSelectedRecord.siteCode = "";
                    this.domain.record.siteCode = "";
                }
            });
    }

    openAuditTypeFindForm() {
        this.auditTypeFindFormComponent.showFindForm();
    }
     
    auditTypeFindFormGridClickOK(rows: AuditTypeFindFormEvent) {
        this.domain.record.auditType = rows[0].auditTypeCode;
    }

    openLocationFindForm() {
        this.locationFindFormComponent.showFindForm({moduleType: 'AM'});
    }
     
    locationFindFormGridClickOK(rows: LocationFindFormEvent) {
        this.domain.record.location = rows[0].locateCode;
    }

    openSupplierFindForm() {
        this.supplierFindFormComponent.showFindForm();
    }
     
    supplierFindFormGridClickOK(rows: SupplierFindFormEvent) {
        this.domain.record.supplier = rows[0].supplierNumber;
    }

    openPartNumberFindForm() {
        this.partNumberFindFormComponent.showFindForm();
    }
     
    partNumberFindFormGridClickOK(rows: PartNumberFindFormEvent) {
        this.domain.record.partNumber = rows[0].partNumber;
    }

    drilldownPartNumber (partNumber: string) {
        this.infoDrilldown.viewInfoDrilldown( partNumber, this.vari[0].PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER );
    }
}