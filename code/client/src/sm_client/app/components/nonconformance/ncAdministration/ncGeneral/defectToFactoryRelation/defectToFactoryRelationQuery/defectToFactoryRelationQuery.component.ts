// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-code-maintenance-query-button-row/tip-code-maintenance-query-button-row.component';import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DefectToFactoryRelationQueryService } from './defectToFactoryRelationQuery.service';
import {DefectToFactoryRelationDomain} from '../defectToFactoryRelation.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../../../components/common/enums-angular';
import BaseComponentController from '../../../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../../../../../../app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { DefectCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/defectCodeFindForm/defectCodeFindForm.component';
import { DefectToFactoryRelationCommonController } from '../defectToFactoryRelationCommon.controller';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
@Component({
	selector: 'defect-to-factory-relation-query',
	templateUrl: './defectToFactoryRelationQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, FormsModule, GenericCodeMaintenanceQueryComponent, DefectCodeFindFormComponent],
        TipCodeMaintenanceQueryButtonRowComponent,        GenericCodeMaintenanceQueryButtonRowComponent,    
  })
export class DefectToFactoryRelationQuery extends DefectToFactoryRelationCommonController implements OnInit, OnDestroy {
    defectToFactoryRelationQueryService: DefectToFactoryRelationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: DefectToFactoryRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(DefectCodeFindFormComponent) defectCodeFindFormComponent : DefectCodeFindFormComponent;

    constructor(defectToFactoryRelationQueryService: DefectToFactoryRelationQueryService, angularDataService: AngularDataService, 
        defectToFactoryRelationDomain: DefectToFactoryRelationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("defectToFactoryRelationQuery", defectToFactoryRelationQueryService,angularDataService, messageDialogBoxService, navigationService, defectToFactoryRelationDomain, tipSharedService);
        
        this.defectToFactoryRelationQueryService = defectToFactoryRelationQueryService;
        this.angularDataService = angularDataService;
        this.domain = defectToFactoryRelationDomain;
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

    queryData() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "defectCode":   this.domain.queryData.defectCode ? this.domain.queryData.defectCode.toUpperCase() : "",
            "defLongDesc":  this.domain.queryData.defLongDesc ? this.domain.queryData.defLongDesc : "",
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.defectToFactoryRelationQueryService.getDefectList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('DefectList: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = lodash.get(data, 'defectList', []);
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

    openDefectCodeFindForm () {
        this.defectCodeFindFormComponent.showFindForm();
    }

    defectCodeFindFormGridClickOK ( selectedRow ) {
        this.domain.queryData.defectCode = selectedRow[0].defectCode;
        this.domain.queryData.defLongDesc = selectedRow[0].defLongDesc;
    }

}
