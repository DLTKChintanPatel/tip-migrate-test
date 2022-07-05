// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { SourceCodeQueryService } from './sourceCodeQuery.service';
import {SourceCodeDomain} from '../sourceCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import {SourceCodeListRequestDTO} from "../../../../common/dataservice/dto/sourceCodeListRequestDTO.model";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";

@Component({
	selector: 'source-code-query',
	templateUrl: './sourceCodeQuery.html'
  })
export class SourceCodeQuery extends BaseComponentController implements OnInit, OnDestroy {
    sourceCodeQueryService: SourceCodeQueryService;
    dataService: DataService;
    vari: any[];
    domain: SourceCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(sourceCodeQueryService: SourceCodeQueryService, dataService: DataService, 
        sourceCodeDomain: SourceCodeDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("sourceCodeQuery", dataService, uiRouter, sourceCodeDomain, tipSharedService);
        
        this.sourceCodeQueryService = sourceCodeQueryService;
        this.dataService = dataService;
        this.domain = sourceCodeDomain;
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
        let params : SourceCodeListRequestDTO = {
            "sourceCode":   this.domain.queryData.sourceCode,
            "sourceDesc":   this.domain.queryData.sourceDesc,
            "rStatus":      this.domain.queryData.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.sourceCodeQueryService.getSourceCodeList( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.sourceList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

}
