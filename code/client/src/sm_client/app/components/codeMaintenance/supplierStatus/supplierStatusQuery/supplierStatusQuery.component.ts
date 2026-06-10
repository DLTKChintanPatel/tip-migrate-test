'use strict';

import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { SupplierStatusQueryService } from './supplierStatusQuery.service';
import {SupplierStatusDomain} from '../supplierStatus.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import {CodeRequestDTO} from "src/sm_client/app/common/dataservice/dto/codeRequestDTO.model";
import {prepareCheckboxParams, triStateCheckBoxToggled} from "../../../../utils/dxUtils/dxCheckboxUtils";
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
@Component({
	selector: 'supplier-status-query',
	templateUrl: './supplierStatusQuery.html',
    standalone: true,
    imports: [
        FormsModule,
        CommonModule,
        DxCheckBoxModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule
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
        supplierStatusDomain: SupplierStatusDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("supplierStatusQuery", angularDataService, navigationService, supplierStatusDomain, tipSharedService, router);
        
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

    queryData() {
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
