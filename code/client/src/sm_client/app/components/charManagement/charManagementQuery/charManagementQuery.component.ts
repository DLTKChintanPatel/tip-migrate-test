// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { CharManagementQueryService } from './charManagementQuery.service';
import {CharManagementDomain} from '../charManagement.domain';
import { CharManagementCommonController } from '../charManagementCommon.controller';
import { CharManagementQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/charManagementQueryRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { CharManagementService } from '../charManagement.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
@Component({
	selector: 'char-management-query',
	templateUrl: './charManagementQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, FormsModule, CommonModule, GenericCodeMaintenanceQueryComponent, GenericCodeMaintenanceQueryButtonRowComponent]
})
export class CharManagementQuery extends CharManagementCommonController implements OnInit, OnDestroy {
    charManagementQueryService: CharManagementQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CharManagementDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    queryDropDown: QueryDropDownType;

    constructor(charManagementQueryService: CharManagementQueryService, charManagementService: CharManagementService,
            charManagementDomain: CharManagementDomain, tipSharedService: TipSharedService) {
        super("charManagementQuery", charManagementService, tipSharedService.navigationService, charManagementDomain, tipSharedService);
        
        this.charManagementQueryService = charManagementQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = charManagementDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;;
        // Removed UI-Router reference - replaced with NavigationService
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.queryDropDown = {};
        this.initDropdownList();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData() {
        let params : CharManagementQueryRequestDTO = {
            "rStatus":        this.domain.userData.active == true ? "A" : "I",
            "businessUnit":   this.userData.businessUnit,
            "drawingNo":      this.domain.userData.drawingNo,
            "drawingRev":     this.domain.userData.drawingRev,
            "partNumber":     this.domain.userData.partNumber,
            "partRevision":   this.domain.userData.partRevision,
            "supplier":       this.domain.userData.supplier,
            "siteCode":       this.domain.userData.siteCode,
            "customerNumber": this.domain.userData.customerNumber,
            "manufacturer":   this.domain.userData.manufacturer,
            "poNumber":       this.domain.userData.poNumber,
            "poLine":         this.domain.userData.poLine,
            "operationCode":  this.domain.userData.operationCode,
            "stepOrder":      this.domain.userData.stepOrder,
            "processCode":    this.domain.userData.processCode,
            "critStatus":     this.domain.userData.critStatus,
            "critDesc":       this.domain.userData.critDesc,
            "uomType":        this.domain.userData.uomType,
            "units2":         this.domain.userData.units2,
            "stepOrderSub":   this.domain.userData.stepOrderSub,
            "isComplete":     this.domain.userData.charManagementStatus,
            "critCode":       this.domain.userData.critCode,
            "refLocation":    this.domain.userData.refLocation
        };

        this.charManagementQueryService.queryCharManagement(params).subscribe(data => {
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.charManagementList ? data.charManagementList : [];
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = null;
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }

    initDropdownList() {
        this.queryDropDown.uomTypeList = [
            {
                "id":   "A",
                "name": "Any"
            },
            {
                "id":   "M",
                "name": "Metric"
            },
            {
                "id":   "I",
                "name": "Imperial"
            } ];

        this.queryDropDown.siteCodeList = [];
        this.queryDropDown.statusList = [
            {
                "id":   "N",
                "name": "NEW"
            },
            {
                "id":   "F",
                "name": "WIP"
            },
            {
                "id":   "T",
                "name": "CMP"
            } ];
    }
}

type QueryDropDownType = {
    uomTypeList?: {
        id ?: string,
        name?: string
    }[],
    siteCodeList?: string[],
    statusList?: {
        id ?: string,
        name?: string
    }[],
}
