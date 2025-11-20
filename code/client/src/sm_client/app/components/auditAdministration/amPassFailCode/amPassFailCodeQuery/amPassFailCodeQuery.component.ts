'use strict';
import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AmPassFailCodeQueryService } from './amPassFailCodeQuery.service';
import {AmPassFailCodeDomain} from '../amPassFailCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { AmPassFailCodesRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amPassFailCodesRequestDTO.model';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@Component({
	selector: 'am-pass-fail-code-query',
	templateUrl: './amPassFailCodeQuery.html',
    standalone: true,
    imports: [
        FormsModule, 
        CommonModule, 
        TipTrimSpaceModule, 
        TipAttributeDirectivesModule, 
        GenericCodeMaintenanceQueryComponent, 
        GenericCodeMaintenanceQueryButtonRowComponent
    ]
})
export class AmPassFailCodeQuery extends BaseComponentController implements OnInit, OnDestroy {
    amPassFailCodeQueryService: AmPassFailCodeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: AmPassFailCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(amPassFailCodeQueryService: AmPassFailCodeQueryService, angularDataService: AngularDataService, amPassFailCodeDomain: AmPassFailCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("amPassFailCodeQuery", angularDataService, navigationService, amPassFailCodeDomain, tipSharedService, router);
        
        this.amPassFailCodeQueryService = amPassFailCodeQueryService;
        this.angularDataService = angularDataService;
        this.domain = amPassFailCodeDomain;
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
        let params: AmPassFailCodesRequestDTO = {
            pfCode : this.domain.queryData.pfCodeQuery,
            rStatus: this.domain.queryData.active == true ? "A" : "I",
            pfCodeDesc : this.domain.queryData.pfCodeDescQuery,
            pfCodeStatus:this.domain.queryData.pfCodeStatQuery,
            businessUnit: this.userData.businessUnit,
            queryLbu: this.domain.queryData.usingChildren
        };
        this.amPassFailCodeQueryService.getAmPassFailCodes(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info("getAmPassFailCodes results: ", data);
            if (data?.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                 this.domain.originalGridData = data?.amPfCodes;

                if (this.domain.originalGridData && this.domain.originalGridData.length) {
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                } else {
                    this.domain.currentRecordIndex = -1;
                }
                if (data?.maxExceeded) {
                    let warningMessage = this.vari[0].RESULT_EXCEEDED_MAX_RECORD_COUNT;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                }
                this.navigate(['/app/ampassfailcode/ampassfailcodelist']);
            }
        });
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info('clearQuery');
        this.domain.queryData = {
            usingChildren: false
        };
    }
}
