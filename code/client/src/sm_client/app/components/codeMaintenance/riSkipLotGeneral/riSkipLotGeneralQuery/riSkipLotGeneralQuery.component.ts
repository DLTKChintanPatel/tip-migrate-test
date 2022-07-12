// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { RiSkipLotGeneralQueryService } from './riSkipLotGeneralQuery.service';
import {RiSkipLotGeneralDomain} from '../riSkipLotGeneral.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import $log from 'hlog';
import { PartGroupFindFormComponent } from '../../../common/findFormAngular/partGroupFindForm/partGroupFindForm.component';


@Component({
	selector: 'ri-skip-lot-general-query',
	templateUrl: './riSkipLotGeneralQuery.html'
  })
export class RiSkipLotGeneralQuery extends BaseComponentController implements OnInit, OnDestroy {
    riSkipLotGeneralQueryService: RiSkipLotGeneralQueryService;
    dataService: DataService;
    vari: any[];
    domain: RiSkipLotGeneralDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(PartGroupFindFormComponent) partGroupFindFormComponent: PartGroupFindFormComponent;


    constructor(riSkipLotGeneralQueryService: RiSkipLotGeneralQueryService, dataService: DataService, 
        riSkipLotGeneralDomain: RiSkipLotGeneralDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("riSkipLotGeneralQuery", dataService, uiRouter, riSkipLotGeneralDomain, tipSharedService);
        
        this.riSkipLotGeneralQueryService = riSkipLotGeneralQueryService;
        this.dataService = dataService;
        this.domain = riSkipLotGeneralDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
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
  

    queryData(){
        $log.info( 'query' );
        let params = {
            "partGroup":     this.domain.queryData.partGroup,
            "skipFrequency": this.domain.queryData.skipFrequency,
            "overrideDays":  this.domain.queryData.overrideDays,
            "qualLotsReq":   this.domain.queryData.qualLotsReq,
            "rstatus":       'A',
            "businessUnit":  this.userData.businessUnit
        };
        this.riSkipLotGeneralQueryService.getRiSkipLotTmplList( params )
            .subscribe( data => {
                $log.info( 'riSkipLotGeneralList: ', data );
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
            } );
    }

}
