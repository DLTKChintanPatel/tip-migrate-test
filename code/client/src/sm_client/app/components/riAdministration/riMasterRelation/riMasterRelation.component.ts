'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import {UIRouter} from '@uirouter/angular';
import {RiMasterRelationDomain} from './riMasterRelation.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { RiMasterRelationService } from './riMasterRelation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import lodash from 'lodash';
import $log from 'hlog';
import { RiMasterRelationCommonController } from './riMasterRelationCommon.controller';
import { TipInfoDrilldownComponent } from '../../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from '../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { PartFamilyFindFormComponent, PartFamilyFindFormEvent } from '../../common/findFormAngular/partFamilyFindForm/partFamilyFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from '../../common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { ManufacturerFindFormComponent, ManufacturerFindFormEvent } from '../../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { FindPartNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findPartNumberRequestDTO.model';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { BusinessUnitOnlyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import { RiMasterSaveUpdateDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riMasterSaveUpdateDeleteRequestDTO.model';
import { RiMasterQueryResultRecordDTO } from 'src/sm_client/app/common/dataservice/dto/riMasterQueryResultRecordDTO.model';

@Component({
	selector: 'ri-master-relation',
    templateUrl: './riMasterRelation.html'
  })
export class RiMasterRelation extends RiMasterRelationCommonController implements OnInit, OnDestroy{
    riMasterRelationService: RiMasterRelationService;
    messageDialogBoxService: MessageDialogBoxService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: RiMasterRelationDomain;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    @ViewChild(TipInfoDrilldownComponent) infoDrilldown: TipInfoDrilldownComponent;
	@ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent: PartNumberFindFormComponent;
	@ViewChild(PartFamilyFindFormComponent) partFamilyFindFormComponent: PartFamilyFindFormComponent;
	@ViewChild(SupplierFindFormComponent) supplierFindFormComponent: SupplierFindFormComponent;
	@ViewChild(ManufacturerFindFormComponent) manufacturerFindFormComponent: ManufacturerFindFormComponent;

    constructor(riMasterRelationService: RiMasterRelationService, riMasterRelationDomain: RiMasterRelationDomain, tipSharedService: TipSharedService) {
        super("riMasterRelation", riMasterRelationDomain, tipSharedService, riMasterRelationService);
        this.riMasterRelationService = riMasterRelationService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = riMasterRelationDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        this.uiRouter = tipSharedService.uiRouter;
        this.domain.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.domain.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.getPwAdmin();
        this.getRiSetup();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getPwAdmin() {
        if (this.objectIsEmpty(this.domain.riPwAdmin)) {
            let params: pwAdminRequestDTO = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            this.riMasterRelationService.getSiPwAdmin(params).subscribe(data => {
                $log.info('get pwadmin: ', data);
                if (data.message) {
                    this.uiRouter.stateService.go('error', {
                        "data": this.getVariMessage(data.message)
                    });
                } else {
                    this.domain.riPwAdmin = data.riPwAdmin;
                }
            });
        }
    }

    getRiSetup () {
        if ( !this.domain.riSetup ||  !this.domain.riSetup.risetupSn ) {
            let params: BusinessUnitOnlyRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.riMasterRelationService.getRiSetup( params ).subscribe( data => {
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.riSetup = data.riSetup;
                }
            } );
        }
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].RI_MASTER_RELATION);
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

    validateSupplierAndGetSiteCodes(checkSupplier = false) {
        if (this.domain.record && this.domain.record.supplier && !this.domain.supplierSiteCodeDisabled) {
            let params: SupplierNameRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.record.supplier
            };
            this.riMasterRelationService.getSupplierName(params).subscribe(data => {
                if (checkSupplier && data.message == "Invalid Supplier") {
                    let warningMessage = this.vari[0].PLEASE_ENTER_VALID_SUPPLIER;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (checkSupplier && data.message && data.message != "Supplier Name") {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.siteCodeArray = data.siteCodeList ? data.siteCodeList : [];
                    this.domain.siteCodeArray.sort();
                }
            });
        }
    }

    findPartInformation () {
        if (!isNullOrEmpty(this.domain.record.partNumber)) {
            if (!this.domain.partInformationList || this.domain.partInformationList.length <= 0) {
                let params: FindPartNumberRequestDTO = {
                    businessUnit: this.userData.businessUnit
                };
                this.riMasterRelationService.getPartNumberList( params ).subscribe( data =>{
                    if ( data.message ) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        // angular.element( '#partNumberQuery' ).modal( 'hide' );
                    } else {
                        if (data.gItemMasterList.length > 0) {
                            this.domain.partInformationList = data.gItemMasterList;
                            let selectedPartList = this.domain.partInformationList.find(x => x.partNumber == this.domain.record.partNumber);
                            this.domain.record.partRevision = selectedPartList ? selectedPartList.partRevision : "";
                        }
                    }
                } );
            } else {
                let selectedPartList = this.domain.partInformationList.find(x => x.partNumber == this.domain.record.partNumber);
                this.domain.record.partRevision = selectedPartList ? selectedPartList.partRevision : "";
            }
        } else {
            this.domain.record.partRevision = "";
        }
    }

    openPartNumberFindForm() {
        if (!this.domain.partNumberDisabled) {
            this.partNumberFindFormComponent.showFindForm(false);
        }
    }

    partNumberFindFormOkClick(rows: PartNumberFindFormEvent) {
        if (rows && rows[0].partNumber) {
            this.domain.record.partNumber = rows[0].partNumber;
            this.domain.record.partCriticalityCode = rows[0].partCriticalityCode;
            this.domain.record.partRevision = rows[0].partRevision;
        }
    }

    openPartFamilyFindForm() {
        if (!this.domain.partFamilyDisabled) {
            this.partFamilyFindFormComponent.showFindForm(false);
        }
    }

    partFamilyFindFormOkClick(rows: PartFamilyFindFormEvent) {
        this.domain.record.partFamily = rows[0].partFamily;
    }

    openSupplierFindForm() {
        if (!this.domain.supplierSiteCodeDisabled) {
            this.supplierFindFormComponent.showFindForm();
        }
    }

    supplierFindFormOkClick(rows: SupplierFindFormEvent) {
        this.domain.record.supplier = rows[0].supplierNumber;
    }

    openManufacturerFindForm() {
        if (!this.domain.manufacturerDisabled) {
            this.manufacturerFindFormComponent.showFindForm(false);
        }
    }

    manufacturerFindFormOkClick(rows: ManufacturerFindFormEvent) {
        this.domain.record.manufacturer = rows[0].manufacturer;
    }

    drilldownPartNumber (partNumber: string) {
        this.infoDrilldown.viewInfoDrilldown( partNumber, this.vari[0].PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER );
    }

    drilldownSupplier (supplier: string) {
        this.infoDrilldown.viewInfoDrilldown( supplier, this.vari[0].SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER );
    }
}