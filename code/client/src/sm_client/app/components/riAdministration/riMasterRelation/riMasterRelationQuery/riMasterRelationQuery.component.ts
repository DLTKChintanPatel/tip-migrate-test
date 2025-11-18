'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { RiMasterRelationQueryService } from './riMasterRelationQuery.service';
import {RiMasterRelationDomain} from '../riMasterRelation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { RiMasterRelationCommonController } from '../riMasterRelationCommon.controller';
import * as lodash from 'lodash';
import { booleanToTf } from 'src/sm_client/app/utils/tipUtils';
import { RiMasterQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riMasterQueryRequestDTO.model';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { ManufacturerFindFormComponent, ManufacturerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { PartFamilyFindFormComponent, PartFamilyFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partFamilyFindForm/partFamilyFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { PartCriticalityFindFormComponent, PartCriticalityFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { RiMasterRelationService } from '../riMasterRelation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';

@Component({
	selector: 'ri-master-relation-query',
	templateUrl: './riMasterRelationQuery.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent,
        TipDateFieldComponent,
        FormsModule,
        CommonModule,
        DxCheckBoxModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        PartCriticalityFindFormComponent,
        LoginIdFindFormComponent,
        PartNumberFindFormComponent,
        PartFamilyFindFormComponent,
        SupplierFindFormComponent,
        ManufacturerFindFormComponent,
        CapitalizeDirective,
        ValidateNumber
    ]
})
export class RiMasterRelationQuery extends RiMasterRelationCommonController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    vari: any[];
    domain: RiMasterRelationDomain;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    // @ViewChild(TipInfoDrilldownComponent) infoDrilldown: TipInfoDrilldownComponent;
	@ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent: PartNumberFindFormComponent;
	@ViewChild(PartFamilyFindFormComponent) partFamilyFindFormComponent: PartFamilyFindFormComponent;
	@ViewChild(SupplierFindFormComponent) supplierFindFormComponent: SupplierFindFormComponent;
	@ViewChild(ManufacturerFindFormComponent) manufacturerFindFormComponent: ManufacturerFindFormComponent;
	@ViewChild(PartCriticalityFindFormComponent) partCriticalityFindFormComponent: PartCriticalityFindFormComponent;
	@ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    directionArray: string[];
    sourceArray: string[];
    siteCodeArray: string[];

    constructor(private riMasterRelationQueryService: RiMasterRelationQueryService, riMasterRelationDomain: RiMasterRelationDomain,
        tipSharedService: TipSharedService, riMasterRelationService: RiMasterRelationService, router: Router) {
        super("riMasterRelationQuery", riMasterRelationDomain, tipSharedService, riMasterRelationService, router);
        
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = riMasterRelationDomain;
        // Removed UI-Router reference - replaced with NavigationService
        this.vari = this.angularDataService.languageObject;        
        this.domain.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.domain.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
        this.directionArray = [ '', 'T', 'R' ];
        this.sourceArray = [ '', 'I', 'N', 'R', 'U' ];
        this.siteCodeArray = [];
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        if (this.domain.queryData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.queryData.partNumber);
        }
        if (this.domain.queryData.supplier) {
            this.angularDataService.addMRUEntry('supplierMRU', this.domain.queryData.supplier);
        }
        let queryDataCopy = lodash.cloneDeep(this.domain.queryData);
        this.convertDataForServer(queryDataCopy);
        let params: RiMasterQueryRequestDTO = {
            "businessUnit":             this.userData.businessUnit,
            "partNumber":               queryDataCopy.partNumber,
            "partRev":                  queryDataCopy.partRev,
            "supplier":                 queryDataCopy.supplier,
            "siteCode":                 queryDataCopy.siteCode,
            "manufacturer":             queryDataCopy.manufacturer,
            "partFamily":               queryDataCopy.partFamily,
            "dateOfFirstReceipt":       queryDataCopy.dateOfFirstReceipt,
            "partCriticalityCode":      queryDataCopy.partCriticalityCode,
            "lotsSkipped":              queryDataCopy.lotsSkipped,
            "qualificationLots":        queryDataCopy.qualificationLots,
            "skipLots":                 queryDataCopy.skipLots,
            "qualifyingLotsReq":        queryDataCopy.qualifyingLotsReq,
            "overrideNumberOfDays":     queryDataCopy.overrideNumberOfDays,
            "reasonChangedSkipLot":     queryDataCopy.reasonChangedSkipLot,
            "dateLastInspected":        queryDataCopy.dateLastInspected,
            "dateLastSkipped":          queryDataCopy.dateLastSkipped,
            "currentLevel":             queryDataCopy.currentLevel,
            "previousLevel":            queryDataCopy.previousLevel,
            "changeDirection":          queryDataCopy.changeDirection,
            "revisedBy":                queryDataCopy.revisedBy,
            "changeSource":             queryDataCopy.changeSource,
            "reasonChangedSampling":    queryDataCopy.reasonChangedSampling,
            "currentLevelRevision":     queryDataCopy.currentLevelRevision,
            "dateRevised":              queryDataCopy.dateRevised,
            "disContSampl":             booleanToTf(queryDataCopy.disContSampl),
            "recordUsedInSampling":     booleanToTf(queryDataCopy.recordUsedInSampling),
            "recordUsedInFirstRcptChk": booleanToTf(queryDataCopy.recordUsedInFirstRcptChk),
            "recordUsedInSkipLotChk":   booleanToTf(queryDataCopy.recordUsedInSkipLotChk),
            "rStatus":                  queryDataCopy.active ? "A" : "I",
        };
        this.riMasterRelationQueryService.getRiMasterRelationQueryResult(params).subscribe(data =>{
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                for (let riMasterRelation of data.riMasterRelationList) {
                    this.convertDataForUI(riMasterRelation);
                }
                this.domain.originalGridData = data.riMasterRelationList;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = {};
                this.domain.record = {};
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }

    validateSupplierAndGetSiteCodes() {
        if (this.domain.queryData && this.domain.queryData.supplier) {
            let params: SupplierNameRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.queryData.supplier
            };
            this.riMasterRelationQueryService.getSupplierName(params).subscribe(data => {
                this.domain.siteCodeArrayForQuery = data.siteCodeList ? data.siteCodeList : [];
                if (this.domain.siteCodeArrayForQuery && this.domain.siteCodeArrayForQuery.indexOf(this.domain.queryData.siteCode) == -1) {
                    this.domain.queryData.siteCode = '';
                }
                this.domain.siteCodeArrayForQuery.sort();
            });
        }
    }

    openPartNumberFindForm() {
        this.partNumberFindFormComponent.showFindForm(false);
    }

    partNumberFindFormOkClick(rows: PartNumberFindFormEvent) {
        if (rows && rows[0].partNumber) {
            this.domain.queryData.partNumber = rows[0].partNumber;
            this.domain.queryData.partCriticalityCode = rows[0].partCriticalityCode;
        }
    }

    openPartFamilyFindForm() {
        this.partFamilyFindFormComponent.showFindForm(false);
    }

    partFamilyFindFormOkClick(rows: PartFamilyFindFormEvent) {
        this.domain.queryData.partFamily = rows[0].partFamily;
    }

    openSupplierFindForm() {
        if (!this.domain.isViewOnly()) {
            this.supplierFindFormComponent.showFindForm();
        }
    }

    supplierFindFormOkClick(rows: SupplierFindFormEvent) {
        if (rows && rows.length > 0 && rows[0].supplierNumber) {
            this.domain.queryData.supplier = rows[0].supplierNumber;
            this.validateSupplierAndGetSiteCodes();
        }
    }

    openManufacturerFindForm() {
        this.manufacturerFindFormComponent.showFindForm(false);
    }

    manufacturerFindFormOkClick(rows: ManufacturerFindFormEvent) {
        this.domain.queryData.manufacturer = rows[0].manufacturer;
    }

    openPartCriticalityFindForm() {
        this.partCriticalityFindFormComponent.showFindForm(false);
    }

    partCriticalityFindFormOkClick(rows: PartCriticalityFindFormEvent) {
        if (rows && rows.length > 0 && rows[0].partCriticalityCode) {
            this.domain.queryData.partCriticalityCode = rows[0].partCriticalityCode;
        }
    }

    openLoginIdFindForm() {
        this.loginIdFindFormComponent.showFindForm();
    }

    loginIdFindFormOkClick(rows: LoginIdFindFormEvent) {
        if (rows && rows.length > 0 && rows[0].loginId) {
            this.domain.queryData.revisedBy = rows[0].loginId;
        }
    }
}
