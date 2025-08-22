// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
// TODO: Fix hlog import - import $log from "hlog";
import { StandardTextQueryService } from './standardTextQuery.service';
import {StandardTextDomain} from '../standardText.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { StandardTextListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/standardTextListRequestDTO.model';
import { StandardTextCommonController } from '../standardTextCommon.controller';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from '../../tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from '../../tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'standard-text-query',
	templateUrl: './standardTextQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ]
  })
export class StandardTextQuery extends StandardTextCommonController implements OnInit, OnDestroy {
    standardTextQueryService: StandardTextQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: StandardTextDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(standardTextQueryService: StandardTextQueryService, angularDataService: AngularDataService, 
        standardTextDomain: StandardTextDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("standardTextQuery", angularDataService, navigationService, standardTextDomain, tipSharedService);
        
        this.standardTextQueryService = standardTextQueryService;
        this.angularDataService = angularDataService;
        this.domain = standardTextDomain;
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

    checkBoxToggled(data) {
        triStateCheckBoxToggled(data);
    }

    queryData(){
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        this.convertDataForQuery(this.domain.queryData);
        let params : StandardTextListRequestDTO = {
            standardText: this.domain.queryData,
            rStatus:      this.domain.queryData.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            queryLbu:     this.domain.queryData.usingChildren
        };
        this.standardTextQueryService.getStandardTextList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'standardTextList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.standardTextList.map(row => {
                        this.convertDataForUI(row);
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentGridResults = [];
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

}
