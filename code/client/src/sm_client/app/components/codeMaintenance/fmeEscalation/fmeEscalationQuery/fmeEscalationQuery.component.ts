'use strict';

import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { FmeEscalationQueryService } from './fmeEscalationQuery.service';
import {FmeEscalationDomain} from '../fmeEscalation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { FmeType } from 'src/sm_client/app/common/dataservice/domain/fmeType.model';
import * as lodash from 'lodash';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'fme-escalation-query',
	templateUrl: './fmeEscalationQuery.html',
    standalone: true,
    imports: [
    CommonModule,
    FormsModule,
    TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceComponent,
    TipDateFieldModule,
    GenericCodeMaintenanceQueryComponent,
    GenericCodeMaintenanceQueryButtonRowComponent,
    TipInfoDrilldownComponent
  ]
  })
export class FmeEscalationQuery extends BaseComponentController {
    fmeEscalationQueryService: FmeEscalationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: FmeEscalationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    fmeTypeList?: FmeType[];

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(fmeEscalationQueryService: FmeEscalationQueryService, angularDataService: AngularDataService, 
        fmeEscalationDomain: FmeEscalationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("fmeEscalationQuery", angularDataService, navigationService, fmeEscalationDomain, tipSharedService, router);
        
        this.fmeEscalationQueryService = fmeEscalationQueryService;
        this.angularDataService = angularDataService;
        this.domain = fmeEscalationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.getFMETypeList();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getFMETypeList() {
        let TYPE_DESCRIPTION_SEPARATOR = " - ";
        let request = {
            "businessUnit": this.userData.businessUnit
        };
        this.fmeEscalationQueryService.getFmeTypeListforCurrentBu(request)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.fmeTypeList = data.fmeTypeList ? data.fmeTypeList : [];
                    this.fmeTypeList.forEach(fmeType => {
                        if (!this.isNullOrEmptyZeroAsNotNull(fmeType.typeDesc)) {
                            fmeType.fullDesc = fmeType.type + TYPE_DESCRIPTION_SEPARATOR + fmeType.typeDesc;
                        } else {
                            fmeType.fullDesc = fmeType.type;
                        }
                    });
                }
            });
    }

    queryData(){
        if (this.domain.queryData.selectedStatus) {
            this.domain.queriedData = lodash.cloneDeep(this.domain.queryData);
            let params = {
                "selectedFMEType":     this.domain.queryData.fmeType,
                "fmeNumber":           this.domain.queryData.fmeNumber,
                "nextEscDate":         this.domain.queryData.nextEscDate?  dateToFrmtDate(this.domain.queryData.nextEscDate) : null,
                "businessUnit":        this.userData.businessUnit,
                "selectedFMEStatus":   this.domain.queryData.selectedStatus,
                "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
            };
            this.fmeEscalationQueryService.getFmeListForEscFme(params)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('FMEList: ', data);
                    if (data.message) {
                        let warningMessage = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                     
                        this.domain.setOriginalGridData(data.fmeList);
                        this.domain.setCurrentGridResults(data.fmeList);
                        this.domain.currentSelectedRecord = {};
                        this.domain.setCurrentRecordIndex(0);
                        this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);

                    }
                });
        } else {
            let warningMessage = this.getVariMessage('SELECT_AT_LEAST_ONE_STATUS');
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
        }
    }

    selectAllOpenStatus () {
        this.domain.queryData.selectedStatus = [ "NEW", "WP", "WA", "WCL" ];
    }

    selectNoStatus () {
        this.domain.queryData.selectedStatus = [];
    }

}
