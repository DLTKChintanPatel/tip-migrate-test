// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {TmSkillClassificationService} from './tmSkillClassification.service';
import {TmSkillClassificationDomain} from './tmSkillClassification.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import * as lodash from 'lodash';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from '../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from '../tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from '../tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
	selector: 'tm-skill-classification',
    templateUrl: './tmSkillClassification.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ]
  })
export class TmSkillClassification extends BaseComponentController implements OnInit, OnDestroy{
    tmSkillClassificationService: TmSkillClassificationService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: TmSkillClassificationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(tmSkillClassificationService: TmSkillClassificationService, angularDataService: AngularDataService,
        tmSkillClassificationDomain: TmSkillClassificationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("tmSkillClassification", angularDataService, navigationService, tmSkillClassificationDomain, tipSharedService);

        this.domain = tmSkillClassificationDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.tmSkillClassificationService = tmSkillClassificationService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmBinLocation953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmBinLocation953 && this.userData.menuAccessMap.MDfrmBinLocation953.accessType == 'E' && this.domain.currentSelectedRecord && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].SKILL_CLASSIFICATION);
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(true);
                }
            });
    }

    deleteSelectedRecord() {
        this.deleteOrReactivateSelectedRecord(false);
    }

    deleteOrReactivateSelectedRecord(isReactivating: boolean) {
        let record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        let params = {
            "isNew":                     false,
            "skillClassificationRecord": record,
            "businessUnit":              this.userData.businessUnit
        };
        params.skillClassificationRecord.RStatus = isReactivating == true ? "A" : "I";
        params.skillClassificationRecord.dateRevised = null;

        this.tmSkillClassificationService.deleteOrReactivateTmSkillClassification( params )
            .subscribe( data => {
                // $log.info( 'saveUpdateTmSkillClassification: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.headerButtonRowComponent.removeFromGrid();
                }
            } );
    }
}
