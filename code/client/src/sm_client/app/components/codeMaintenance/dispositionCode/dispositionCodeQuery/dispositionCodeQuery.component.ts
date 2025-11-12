'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DispositionCodeQueryService } from './dispositionCodeQuery.service';
import {DispositionCodeDomain} from '../dispositionCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { prepareCheckboxParams, triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { Router } from '@angular/router';
@Component({
	selector: 'disposition-code-query',
	templateUrl: './dispositionCodeQuery.html',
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
export class DispositionCodeQuery extends BaseComponentController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    vari: any[];
    domain: DispositionCodeDomain;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(private dispositionCodeQueryService: DispositionCodeQueryService, angularDataService: AngularDataService, 
        dispositionCodeDomain: DispositionCodeDomain, private messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("dispositionCodeQuery", angularDataService, navigationService, dispositionCodeDomain, tipSharedService, router);
        
        this.angularDataService = angularDataService;
        this.domain = dispositionCodeDomain;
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
        // TODO: Fix hlog usage - $log.info( 'query' );
        let params = {
            "disCode":               this.domain.queryData.disCode,
            "disLongDesc":           this.domain.queryData.disLongDesc,
            "rStatus":               this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":          this.userData.businessUnit,
            "mrpDisCode":            this.domain.queryData.mrpDisCode,
            "forceFailChain":        prepareCheckboxParams(this.domain.queryData, 'forceFailChain'),
            "forcePopupComplete":    prepareCheckboxParams(this.domain.queryData, 'forcePopupComplete'),
            "promptForConfigUpdate": prepareCheckboxParams(this.domain.queryData, 'promptForConfigUpdate'),
            "deviceHistoryCheck":    prepareCheckboxParams(this.domain.queryData, 'deviceHistoryCheck'),
            "useForRework":          prepareCheckboxParams(this.domain.queryData, 'useForRework'),
            "markNoNaAppr":          prepareCheckboxParams(this.domain.queryData, 'markNoNaAppr'),
            "queryLbu":              this.domain.queryData.usingChildren,
        };
        this.dispositionCodeQueryService.findDispositionCodeList(params)
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'dispositionCodeList: ', data );
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.dispositionCodeList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
