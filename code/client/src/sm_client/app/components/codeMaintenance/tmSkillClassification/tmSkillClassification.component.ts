// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {TmSkillClassificationService} from './tmSkillClassification.service';
import {TmSkillClassificationDomain} from './tmSkillClassification.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import lodash from 'lodash';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';

@Component({
	selector: 'tm-skill-classification',
    templateUrl: './tmSkillClassification.html'
  })
export class TmSkillClassification extends BaseComponentController implements OnInit, OnDestroy{
    tmSkillClassificationService: TmSkillClassificationService;
    dataService: DataService;
    vari: any[];
    domain: TmSkillClassificationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(tmSkillClassificationService: TmSkillClassificationService, dataService: DataService,
        tmSkillClassificationDomain: TmSkillClassificationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("tmSkillClassification", dataService, uiRouter, tmSkillClassificationDomain, rootScope);

        this.domain = tmSkillClassificationDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.tmSkillClassificationService = tmSkillClassificationService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;

        rootScope.$on('UPDATE_LANG', () => {
            this.vari = this.dataService.returnLanguage();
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
        // record.dateRevised = dateToFrmtDateDetailed(record.dateRevised);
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
