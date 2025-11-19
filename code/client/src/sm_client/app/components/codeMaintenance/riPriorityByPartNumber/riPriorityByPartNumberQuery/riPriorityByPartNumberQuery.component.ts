'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { RiPriorityByPartNumberQueryService } from './riPriorityByPartNumberQuery.service';
import {RiPriorityByPartNumberDomain} from '../riPriorityByPartNumber.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { dateToFrmtDateYyyyMmDd } from 'src/sm_client/app/utils/dateUtils';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
    selector: 'ri-priority-by-part-number-query',
    templateUrl: './riPriorityByPartNumberQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        PartNumberFindFormComponent,
        CapitalizeDirective
    ]
})
export class RiPriorityByPartNumberQuery extends BaseComponentController implements OnInit, OnDestroy {
    riPriorityByPartNumberQueryService: RiPriorityByPartNumberQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: RiPriorityByPartNumberDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    partNumberMRUValues: string[];

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent: PartNumberFindFormComponent;

    constructor(riPriorityByPartNumberQueryService: RiPriorityByPartNumberQueryService, angularDataService: AngularDataService, 
        riPriorityByPartNumberDomain: RiPriorityByPartNumberDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("riPriorityByPartNumberQuery", angularDataService, navigationService, riPriorityByPartNumberDomain, tipSharedService, router);
        
        this.riPriorityByPartNumberQueryService = riPriorityByPartNumberQueryService;
        this.angularDataService = angularDataService;
        this.domain = riPriorityByPartNumberDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        this.partNumberMRUValues = this.angularDataService.getMRUList('partNumberMRU');

    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    convertDataForUI(item) {
        item.clearDateText = dateToFrmtDateYyyyMmDd(item.clearDate);
    }

    updateMRUs () {
        if (this.domain.queryData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.queryData.partNumber);
        }
    }

    queryData(){
        // TODO: Fix hlog usage - $log.info( 'query' );
        let params = {
            "partNumber":         this.domain.queryData.partNumber,
            "inspPriority":       this.domain.queryData.inspPriority,
            "businessUnit":       this.userData.businessUnit,
            "onlyWithPartNumber": true
        };
        this.updateMRUs();
        this.riPriorityByPartNumberQueryService.getRiPriorityList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'riPriorityList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.riPriorityList.map(row => {
                        this.convertDataForUI(row);
                        return row;
                    });
                    this.domain.setCurrentGridResults(modifiedData);
                    this.domain.setOriginalGridData(modifiedData);
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );

    }

    partNumberFindFormGridClickOK ( rows ) {

        this.domain.queryData.partNumber = rows[0].partNumber;
    }

    openPartNumberFindForm() {
        this.partNumberFindFormComponent.showFindForm();
    }

}
