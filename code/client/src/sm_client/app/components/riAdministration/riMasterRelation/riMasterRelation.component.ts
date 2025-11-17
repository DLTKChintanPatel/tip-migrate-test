'use strict';
import { Component, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {RiMasterRelationDomain} from './riMasterRelation.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { RiMasterRelationService } from './riMasterRelation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import * as lodash from 'lodash';
import { RiMasterRelationCommonController } from './riMasterRelationCommon.controller';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { PartFamilyFindFormComponent, PartFamilyFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partFamilyFindForm/partFamilyFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { ManufacturerFindFormComponent, ManufacturerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { BusinessUnitOnlyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import { RiMasterSaveUpdateDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riMasterSaveUpdateDeleteRequestDTO.model';
import { RiMasterQueryResultRecordDTO } from 'src/sm_client/app/common/dataservice/dto/riMasterQueryResultRecordDTO.model';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
@Component({
	selector: 'ri-master-relation',
    templateUrl: './riMasterRelation.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceHeaderButtonRowComponent,
    GenericCodeMaintenanceTabsComponent,
    FormsModule,
    CommonModule,
    PartNumberFindFormComponent,
    PartFamilyFindFormComponent,
    SupplierFindFormComponent,
    ManufacturerFindFormComponent,
    LanguageOptionsComponent,
    TipInfoDrilldownComponent,
    CapitalizeDirective
  ]
  })
export class RiMasterRelation extends RiMasterRelationCommonController {
    riMasterRelationService: RiMasterRelationService;
    messageDialogBoxService: MessageDialogBoxService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: RiMasterRelationDomain;
    navigationService: NavigationService;
    siteCodeArray: string[];
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    @ViewChild(TipInfoDrilldownComponent) infoDrilldown: TipInfoDrilldownComponent;
	@ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent: PartNumberFindFormComponent;
	@ViewChild(PartFamilyFindFormComponent) partFamilyFindFormComponent: PartFamilyFindFormComponent;
	@ViewChild(SupplierFindFormComponent) supplierFindFormComponent: SupplierFindFormComponent;
	@ViewChild(ManufacturerFindFormComponent) manufacturerFindFormComponent: ManufacturerFindFormComponent;

    constructor(riMasterRelationService: RiMasterRelationService, riMasterRelationDomain: RiMasterRelationDomain, tipSharedService: TipSharedService, router: Router) {
        super("riMasterRelation", riMasterRelationDomain, tipSharedService, riMasterRelationService, router);
        this.riMasterRelationService = riMasterRelationService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = riMasterRelationDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        // Removed UI-Router reference - replaced with NavigationService
        this.domain.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.domain.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.getPwAdmin();
        this.getRiSetup();
        
        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            this.executeNewRecordAction();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getPwAdmin() {
        if (objectIsEmpty(this.domain.riPwAdmin)) {
            let params: pwAdminRequestDTO = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            this.riMasterRelationService.getSiPwAdmin(params).subscribe(data => {
                // TODO: Fix hlog usage - $log.info('get pwadmin: ', data);
                if (data.message) {
                    this.navigate(['error'], {
                        "data": this.getVariMessage(data.message)
                    });
                } else {
                    this.domain.riPwAdmin = data.riPwAdmin;
                }
            });
        }
    }

    getRiSetup(): void {
        if (!this.domain.riSetup?.risetupSn) {
            let params: BusinessUnitOnlyRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.riMasterRelationService.getRiSetup( params ).subscribe( data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.riSetup = data.riSetup;
                }
            } );
        }
    }

    executeNewRecordAction(): void {
        if (this.navigationService.getCurrentState()?.includes("rimasterrelationskiplot")) {
            this.domain.newRecordNavigationState = "/app/rimasterrelation/rimasterrelationskiplot";
            this.enabledDiabledHeaderFldsBasedOnRiSetup(this.domain.riSetup?.skipLotKeyRel);
        } else if (this.navigationService.getCurrentState()?.includes("rimasterrelationfirstreceipt")) {
            this.domain.newRecordNavigationState = "/app/rimasterrelation/rimasterrelationfirstreceipt";
            this.enabledDiabledHeaderFldsBasedOnRiSetup(this.domain.riSetup?.firstRcptKeyRel);
        } else {
            this.domain.newRecordNavigationState = "/app/rimasterrelation/rimasterrelationsampling";
            this.enabledDiabledHeaderFldsBasedOnRiSetup(this.domain.riSetup?.autoSampKeyRel);
            this.domain.record.partRevision = this.domain.riSetup?.substPartRev;
        }
        this.navigateWithReload(this.domain.newRecordNavigationState, { "reload": this.domain.newRecordNavigationState });
    }

    enabledDiabledHeaderFldsBasedOnRiSetup(parameter: string): void {
        this.domain.partNumberDisabled = ["O", "F"].includes(parameter);
        this.domain.supplierSiteCodeDisabled = ["M", "O"].includes(parameter);
        this.domain.partFamilyDisabled = ["S", "M", "B", "O"].includes(parameter);
        this.domain.manufacturerDisabled = ["S", "F"].includes(parameter);
        this.domain.partRevisionDisabled = this.domain.partNumberDisabled
            || this.domain.riSetup?.ignorePartRev == 'T'
            || this.domain.newRecordNavigationState == "/app/rimasterrelation/rimasterrelationsampling";
    }

    reactivateSelectedRecord(): void {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].RI_MASTER_RELATION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(true);
                }
            });
    }

    deleteSelectedRecord(): void {
        this.deleteOrReactivateSelectedRecord(false);
    }
    
    deleteOrReactivateSelectedRecord(isReactivating: boolean): void {
        let record: RiMasterQueryResultRecordDTO = lodash.cloneDeep(this.domain.record);
        this.convertDataForServer(record);
        let params: RiMasterSaveUpdateDeleteRequestDTO = {
            "riMaster":                 record,
            "businessUnit":             this.userData.businessUnit,
            "isCreating":               false,
            "isUpdating":               false,
            "isDeleting":               !isReactivating,
            "isReactivating":           isReactivating,
            "manufacturerDisabled":     this.domain.manufacturerDisabled,
            "partFamilyDisabled":       this.domain.partFamilyDisabled,
            "supplierSiteCodeDisabled": this.domain.supplierSiteCodeDisabled,
            "partNumberDisabled":       this.domain.partNumberDisabled
        };
        this.riMasterRelationService.saveUpdateDeleteRiMasterRecord(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    warningMessage = warningMessage.replace("%1%", this.vari[0].RI_MASTER_RELATION);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.headerButtonRowComponent.removeFromGrid();
                }
            });
    }

    validateSupplierAndGetSiteCodes(checkSupplier = false): void {
        if (this.domain.record?.supplier && !this.domain.supplierSiteCodeDisabled) {
            let params: SupplierNameRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.record.supplier
            };
            this.riMasterRelationService.getSupplierName(params).subscribe(data => {
                if (checkSupplier && data.message == "Invalid Supplier") {
                    this.showMessageBox('PLEASE_ENTER_VALID_SUPPLIER', this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (checkSupplier && data.message && data.message != "Supplier Name") {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.siteCodeArray = data.siteCodeList ?? [];
                    this.siteCodeArray.sort();
                }
            });
        }
    }

    findPartInformation(): void {
        if (!this.domain.record.partNumber) {
            this.domain.record.partRevision = null;
            return;
        }
        if (this.domain.riSetup.ignorePartRev == "T" 
            || this.navigationService.getCurrentState()?.includes("rimasterrelationsampling")) {
            this.domain.record.partRevision = this.domain.riSetup.substPartRev;
            return;
        }
        const params: ItemMasterRequestDTO = {
            "partNumber":   this.domain.record.partNumber,
            "businessUnit": this.userData.businessUnit
        };
        this.riMasterRelationService.getPartNumberInfo(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
            this.domain.record.partRevision = this.getPartRevision(data.itemMaster?.partRevision);
        });
    }

    getPartRevision(partRevision: string): string {
        return this.domain.riSetup.ignorePartRev == "T"
            || !partRevision?.trim()
            || this.domain.newRecordNavigationState == "/app/rimasterrelation/rimasterrelationsampling"
            ? this.domain.riSetup.substPartRev
            : partRevision;
    }

    openPartNumberFindForm(): void {
        if (!this.domain.partNumberDisabled) {
            this.partNumberFindFormComponent.showFindForm(false);
        }
    }

    partNumberFindFormOkClick(rows: PartNumberFindFormEvent): void {
        this.domain.record.partNumber = rows[0].partNumber;
        this.domain.record.partCriticalityCode = rows[0].partCriticalityCode;
        this.domain.record.partRevision = this.getPartRevision(rows[0].partRevision);
    }

    openPartFamilyFindForm(): void {
        if (!this.domain.partFamilyDisabled) {
            this.partFamilyFindFormComponent.showFindForm(false);
        }
    }

    partFamilyFindFormOkClick(rows: PartFamilyFindFormEvent): void {
        this.domain.record.partFamily = rows[0].partFamily;
    }

    openSupplierFindForm(): void {
        if (!this.domain.supplierSiteCodeDisabled) {
            this.supplierFindFormComponent.showFindForm();
        }
    }

    supplierFindFormOkClick(rows: SupplierFindFormEvent): void {
        this.domain.record.supplier = rows[0].supplierNumber;
        this.validateSupplierAndGetSiteCodes();
    }

    openManufacturerFindForm(): void {
        if (!this.domain.manufacturerDisabled) {
            this.manufacturerFindFormComponent.showFindForm(false);
        }
    }

    manufacturerFindFormOkClick(rows: ManufacturerFindFormEvent): void {
        this.domain.record.manufacturer = rows[0].manufacturer;
    }

    drilldownPartNumber(partNumber: string): void {
        this.infoDrilldown.viewInfoDrilldown( partNumber, this.vari[0].PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER );
    }

    drilldownSupplier(supplier: string): void {
        this.infoDrilldown.viewInfoDrilldown( supplier, this.vari[0].SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER );
    }
}
