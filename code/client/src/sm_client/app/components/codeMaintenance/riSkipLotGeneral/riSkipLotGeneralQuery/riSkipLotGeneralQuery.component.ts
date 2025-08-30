// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';
import { Component, ViewChild} from '@angular/core';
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
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
@Component({
	selector: 'ri-skip-lot-general-query',
	templateUrl: './riSkipLotGeneralQuery.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent, 
        FormsModule, 
        GenericCodeMaintenanceQueryComponent, 
        PartGroupFindFormComponent,
        GenericCodeMaintenanceQueryButtonRowComponent]
})
export class RiSkipLotGeneralQuery extends BaseComponentController {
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

    queryData(): void {
        if (this.queryComponent && this.queryComponent.performQuery) {
            this.queryComponent.performQuery();
        }
    }

    openPartGroupFindForm(): void {
        if (this.partGroupFindFormComponent) {
            this.partGroupFindFormComponent.showFindForm();
        }
    }

    partGroupFindFormGridClickOK(selectedRows: any[]): void {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].partGroup) {
            this.domain.userData.partGroup = selectedRows[0].partGroup;
        }
    }
}
