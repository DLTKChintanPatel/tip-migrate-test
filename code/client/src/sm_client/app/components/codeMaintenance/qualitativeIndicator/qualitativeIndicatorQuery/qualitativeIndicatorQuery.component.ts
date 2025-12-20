'use strict';
import { Component, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { QualitativeIndicatorQueryService } from './qualitativeIndicatorQuery.service';
import {QualitativeIndicatorDomain} from '../qualitativeIndicator.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import {CodeRequestDTO} from "src/sm_client/app/common/dataservice/dto/codeRequestDTO.model";
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
@Component({
	selector: 'qualitative-indicator-query',
	templateUrl: './qualitativeIndicatorQuery.html',
    standalone: true,
    imports: [
        FormsModule, 
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class QualitativeIndicatorQuery extends BaseComponentController {
    qualitativeIndicatorQueryService: QualitativeIndicatorQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: QualitativeIndicatorDomain;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(qualitativeIndicatorQueryService: QualitativeIndicatorQueryService, angularDataService: AngularDataService, 
        qualitativeIndicatorDomain: QualitativeIndicatorDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("qualitativeIndicatorQuery", angularDataService, navigationService, qualitativeIndicatorDomain, tipSharedService, router);
        
        this.qualitativeIndicatorQueryService = qualitativeIndicatorQueryService;
        this.angularDataService = angularDataService;
        this.domain = qualitativeIndicatorDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    queryData() {
        let params : CodeRequestDTO = {
            "code":         this.domain.queryData.qicCode,
            "codeDesc":     this.domain.queryData.qicDesc,
            "RStatus":      this.domain.queryData.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.qualitativeIndicatorQueryService.getQICCodesList(params).subscribe( data => {
            if(data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.srQICCodeList || [];
                this.domain.currentRecordIndex = -1;
                this.domain.currentSelectedRecord = null;
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }
}
