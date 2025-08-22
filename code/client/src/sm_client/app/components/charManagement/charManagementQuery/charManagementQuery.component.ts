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
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'char-management-query',
	templateUrl: './charManagementQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ]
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
            "rStatus":        this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":   this.userData.businessUnit,
            "drawingNo":      this.domain.queryData.drawingNo,
            "drawingRev":     this.domain.queryData.drawingRev,
            "partNumber":     this.domain.queryData.partNumber,
            "partRevision":   this.domain.queryData.partRevision,
            "supplier":       this.domain.queryData.supplier,
            "siteCode":       this.domain.queryData.siteCode,
            "customerNumber": this.domain.queryData.customerNumber,
            "manufacturer":   this.domain.queryData.manufacturer,
            "poNumber":       this.domain.queryData.poNumber,
            "poLine":         this.domain.queryData.poLine,
            "operationCode":  this.domain.queryData.operationCode,
            "stepOrder":      this.domain.queryData.stepOrder,
            "processCode":    this.domain.queryData.processCode,
            "critStatus":     this.domain.queryData.critStatus,
            "critDesc":       this.domain.queryData.critDesc,
            "uomType":        this.domain.queryData.uomType,
            "units2":         this.domain.queryData.units2,
            "stepOrderSub":   this.domain.queryData.stepOrderSub,
            "isComplete":     this.domain.queryData.charManagementStatus,
            "critCode":       this.domain.queryData.critCode,
            "refLocation":    this.domain.queryData.refLocation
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
