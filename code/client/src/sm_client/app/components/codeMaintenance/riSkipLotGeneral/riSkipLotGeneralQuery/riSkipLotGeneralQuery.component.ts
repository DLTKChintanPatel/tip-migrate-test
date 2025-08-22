// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { RiSkipLotGeneralQueryService } from './riSkipLotGeneralQuery.service';
import {RiSkipLotGeneralDomain} from '../riSkipLotGeneral.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
// TODO: Fix hlog import - import $log from "hlog";
import { PartGroupFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from '../../tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from '../../tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'ri-skip-lot-general-query',
	templateUrl: './riSkipLotGeneralQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ]
  })
export class RiSkipLotGeneralQuery extends BaseComponentController implements OnInit, OnDestroy {
    riSkipLotGeneralQueryService: RiSkipLotGeneralQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: RiSkipLotGeneralDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(PartGroupFindFormComponent) partGroupFindFormComponent: PartGroupFindFormComponent;

    constructor(riSkipLotGeneralQueryService: RiSkipLotGeneralQueryService, angularDataService: AngularDataService, 
        riSkipLotGeneralDomain: RiSkipLotGeneralDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("riSkipLotGeneralQuery", angularDataService, navigationService, riSkipLotGeneralDomain, tipSharedService);
        
        this.riSkipLotGeneralQueryService = riSkipLotGeneralQueryService;
        this.angularDataService = angularDataService;
        this.domain = riSkipLotGeneralDomain;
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

    openPartGroupFindForm() {
        this.partGroupFindFormComponent.showFindForm();
    }
  
    partGroupFindFormGridClickOK( rows ){
        this.domain.queryData.partGroup = rows[0].partGroup;
    }

    queryData(): void{
        // TODO: Fix hlog usage - $log.info( 'query' );
        let params = {
            "partGroup":     this.domain.queryData.partGroup,
            "skipFrequency": this.domain.queryData.skipFrequency,
            "overrideDays":  this.domain.queryData.overrideDays,
            "qualLotsReq":   this.domain.queryData.qualLotsReq,
            "rstatus":       this.domain.queryData.active ? 'A' : 'I',
            "businessUnit":  this.userData.businessUnit
        };
        this.riSkipLotGeneralQueryService.getRiSkipLotTmplList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'riSkipLotGeneralList: ', data );
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.setOriginalGridData(data.riSkipLotTmplList);
                    this.domain.setCurrentGridResults(data.riSkipLotTmplList);
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } 
        );
    }

}
