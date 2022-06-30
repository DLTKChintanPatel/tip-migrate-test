// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { TmSkillClassificationQueryService } from './tmSkillClassificationQuery.service';
import {TmSkillClassificationDomain} from '../tmSkillClassification.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';

@Component({
	selector: 'tm-skill-classification-query',
	templateUrl: './tmSkillClassificationQuery.html'
  })
export class TmSkillClassificationQuery extends BaseComponentController implements OnInit, OnDestroy {
    tmSkillClassificationQueryService: TmSkillClassificationQueryService;
    dataService: DataService;
    vari: any[];
    domain: TmSkillClassificationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(tmSkillClassificationQueryService: TmSkillClassificationQueryService, dataService: DataService, 
        tmSkillClassificationDomain: TmSkillClassificationDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("tmSkillClassificationQuery", dataService, uiRouter, tmSkillClassificationDomain, rootScope);
        
        this.tmSkillClassificationQueryService = tmSkillClassificationQueryService;
        this.dataService = dataService;
        this.domain = tmSkillClassificationDomain;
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

    queryData(){
        
        let params = {
            "skillClass":     this.domain.queryData.skillClassification,
            "skillClassDesc": this.domain.queryData.skillClassificationDesc,
            "rStatus":        this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":   this.userData.businessUnit,
            "queryLbu":       this.domain.queryData.usingChildren
        };
        this.tmSkillClassificationQueryService.getTmSkillClassificationList( params )
            .subscribe( data => {
                // $log.info( 'getTmSkillClassificationList: ', data );
                if ( data.message ) {
                   this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.skillClassificationList;
                    this.domain.currentGridResults = data.skillClassificationList;
                    for (let item of this.domain.originalGridData) {
                        item.dateRevised = new Date(item.dateRevised);
                    }
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
     
    }

}
