// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { SupplierStatusQueryService } from './supplierStatusQuery.service';
import {SupplierStatusDomain} from '../supplierStatus.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import {CodeRequestDTO} from "src/sm_client/app/common/dataservice/dto/codeRequestDTO.model";
import {prepareCheckboxParams, triStateCheckBoxToggled} from "../../../../utils/dxUtils/dxCheckboxUtils";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
@Component({
	selector: 'supplier-status-query',
	templateUrl: './supplierStatusQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    FormsModule,
    CommonModule,
    DxCheckBoxModule,
    GenericCodeMaintenanceQueryComponent,
    GenericCodeMaintenanceQueryButtonRowComponent
  ]
  })
export class SupplierStatusQuery extends BaseComponentController implements OnInit, OnDestroy {
    supplierStatusQueryService: SupplierStatusQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: SupplierStatusDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    mrpList = ["", "A", "D", "U"];

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(supplierStatusQueryService: SupplierStatusQueryService, angularDataService: AngularDataService, 
        supplierStatusDomain: SupplierStatusDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("supplierStatusQuery", angularDataService, navigationService, supplierStatusDomain, tipSharedService);
        
        this.supplierStatusQueryService = supplierStatusQueryService;
        this.angularDataService = angularDataService;
        this.domain = supplierStatusDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        let params : CodeRequestDTO = {
            "code":               this.domain.queryData.supplierStatus,
            "codeDesc":           this.domain.queryData.statusDesc,
            "mrp":                this.domain.queryData.statusCode,
            "RStatus":            this.domain.queryData.active == true ? "A" : "I",
            "appliesToSupplier":  prepareCheckboxParams(this.domain.queryData, "appliesToSupplier"),
            "appliesToPart":      prepareCheckboxParams(this.domain.queryData, "appliesToPart"),
            "appliesToCommodity": prepareCheckboxParams(this.domain.queryData, "appliesToCommodity"),
            "businessUnit":       this.userData.businessUnit,
            "queryLbu":           this.domain.queryData.usingChildren
        };
        this.supplierStatusQueryService.getSupplierStatusList( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.supplierStatusCodes;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

}
