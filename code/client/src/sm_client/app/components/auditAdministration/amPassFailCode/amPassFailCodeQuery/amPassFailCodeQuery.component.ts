// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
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
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { AmPassFailCodesRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amPassFailCodesRequestDTO.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'am-pass-fail-code-query',
	templateUrl: './amPassFailCodeQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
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

    constructor(amPassFailCodeQueryService: AmPassFailCodeQueryService, angularDataService: AngularDataService, 
        amPassFailCodeDomain: AmPassFailCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("amPassFailCodeQuery", angularDataService, navigationService, amPassFailCodeDomain, tipSharedService);
        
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
                this.navigationService.goToState('app.ampassfailcode.ampassfailcodelist');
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
