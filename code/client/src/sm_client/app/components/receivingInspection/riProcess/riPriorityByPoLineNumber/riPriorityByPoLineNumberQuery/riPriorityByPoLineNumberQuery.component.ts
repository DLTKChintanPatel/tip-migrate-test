'use strict';

import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';import { RiPriorityByPoLineNumberQueryService } from './riPriorityByPoLineNumberQuery.service';
import {RiPriorityByPoLineNumberDomain} from '../riPriorityByPoLineNumber.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../../components/common/enums-angular';
import BaseComponentController from '../../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { RiPriorityListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riPriorityListRequestDTO.model';
import { PoNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';
@Component({
	selector: 'ri-priority-by-po-line-number-query',
	templateUrl: './riPriorityByPoLineNumberQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        PoNumberFindFormComponent,
        CapitalizeDirective,
        ValidateNumber
    ]
})
export class RiPriorityByPoLineNumberQuery extends BaseComponentController implements OnInit, OnDestroy {
    riPriorityByPoLineNumberQueryService: RiPriorityByPoLineNumberQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: RiPriorityByPoLineNumberDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(PoNumberFindFormComponent) poNumberFindFormComponent: PoNumberFindFormComponent;

    poNumberMRUValues?: string[];
    priorityComboList?: string[];
    constructor(riPriorityByPoLineNumberQueryService: RiPriorityByPoLineNumberQueryService, angularDataService: AngularDataService, 
        riPriorityByPoLineNumberDomain: RiPriorityByPoLineNumberDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("riPriorityByPoLineNumberQuery", angularDataService, navigationService, riPriorityByPoLineNumberDomain, tipSharedService, router);
        
        this.riPriorityByPoLineNumberQueryService = riPriorityByPoLineNumberQueryService;
        this.angularDataService = angularDataService;
        this.domain = riPriorityByPoLineNumberDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.poNumberMRUValues = this.angularDataService.getMRUList('poNumberMRU');
        this.priorityComboList = ['0','1','2','3','4','5','6','7','8','9'];
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    openPoNumberFindForm() {
        this.poNumberFindFormComponent.showFindForm();
    }

    poNumberFindFormClickOk(data) {
        this.domain.queryData.poNumber = data[0].poNumber;
    }

    queryData(){
        if (this.domain.queryData.poNumber) {
            this.angularDataService.addMRUEntry('poNumberMRU', this.domain.queryData.poNumber);
        }

        let params : RiPriorityListRequestDTO = {
            poNumber:             this.domain.queryData.poNumber,
            lineNumber:           this.domain.queryData.lineNumber,
            inspPriority:         this.domain.queryData.inspPriority,
            businessUnit:         this.userData.businessUnit,
            onlyWithPoLineNumber: true
        };
        this.riPriorityByPoLineNumberQueryService.getRiPriorityList( params )
            .subscribe( data => {
                if ( data?.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.riPriorityList.map(row => {
                        this.convertDataForUI(row);
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

    convertDataForUI(item) {
        item.clearDateText = item.clearDate;
        item.clearDate = new Date(item.clearDate);
    }
}
