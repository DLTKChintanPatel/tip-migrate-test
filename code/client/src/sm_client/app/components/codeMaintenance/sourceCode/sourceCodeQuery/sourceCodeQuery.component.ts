// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';
import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { SourceCodeQueryService } from './sourceCodeQuery.service';
import {SourceCodeDomain} from '../sourceCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import {SourceCodeListRequestDTO} from "src/sm_client/app/common/dataservice/dto/sourceCodeListRequestDTO.model";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
@Component({
	selector: 'source-code-query',
	templateUrl: './sourceCodeQuery.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent, 
        FormsModule, 
        GenericCodeMaintenanceQueryComponent,
    GenericCodeMaintenanceQueryButtonRowComponent]
})
export class SourceCodeQuery extends BaseComponentController implements OnInit, OnDestroy {
    sourceCodeQueryService: SourceCodeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: SourceCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(sourceCodeQueryService: SourceCodeQueryService, angularDataService: AngularDataService, 
        sourceCodeDomain: SourceCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("sourceCodeQuery", angularDataService, navigationService, sourceCodeDomain, tipSharedService);
        
        this.sourceCodeQueryService = sourceCodeQueryService;
        this.angularDataService = angularDataService;
        this.domain = sourceCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }
}
