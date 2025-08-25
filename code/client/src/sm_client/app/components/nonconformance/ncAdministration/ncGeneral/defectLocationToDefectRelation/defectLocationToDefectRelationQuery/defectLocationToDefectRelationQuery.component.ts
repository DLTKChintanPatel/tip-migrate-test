// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-code-maintenance-query-button-row/tip-code-maintenance-query-button-row.component';import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DefectLocationToDefectRelationQueryService } from './defectLocationToDefectRelationQuery.service';
import {DefectLocationToDefectRelationDomain} from '../defectLocationToDefectRelation.domain';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import * as lodash from 'lodash';
// TODO: Fix hlog import - import $log from "hlog";
import { MdDefectLocationListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/mdDefectLocationListRequestDTO.model';
import { DefectLocationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/defectLocationFindForm/defectLocationFindForm.component';
import { DefectLocationToDefectRelationCommonController } from '../defectLocationToDefectRelationCommon.controller';
import { DefectLocationToDefectRelationService } from '../defectLocationToDefectRelation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
@Component({
	selector: 'defect-location-to-defect-relation-query',
	templateUrl: './defectLocationToDefectRelationQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, FormsModule, GenericCodeMaintenanceQueryComponent, DefectLocationFindFormComponent],
        TipCodeMaintenanceQueryButtonRowComponent,        GenericCodeMaintenanceQueryButtonRowComponent,    
  })
export class DefectLocationToDefectRelationQuery extends DefectLocationToDefectRelationCommonController implements OnInit, OnDestroy {
    defectLocationToDefectRelationQueryService: DefectLocationToDefectRelationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: DefectLocationToDefectRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(DefectLocationFindFormComponent) defectLocationFindFormComponent: DefectLocationFindFormComponent;

    constructor(defectLocationToDefectRelationQueryService: DefectLocationToDefectRelationQueryService, angularDataService: AngularDataService, 
        defectLocationToDefectRelationDomain: DefectLocationToDefectRelationDomain, messageDialogBoxService: MessageDialogBoxService, 
        navigationService: NavigationService, tipSharedService: TipSharedService, defectLocationToDefectRelationService: DefectLocationToDefectRelationService) {
        super("defectLocationToDefectRelationQuery", defectLocationToDefectRelationService, angularDataService, messageDialogBoxService, 
            navigationService, defectLocationToDefectRelationDomain, tipSharedService);
        this.defectLocationToDefectRelationQueryService = defectLocationToDefectRelationQueryService;
        this.angularDataService = angularDataService;
        this.domain = defectLocationToDefectRelationDomain;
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

    queryDefectLocationData() {
        let params: MdDefectLocationListRequestDTO = {
            "businessUnit":   this.userData.businessUnit,
            "defectLocation": lodash.toUpper(this.domain.queryData.defectLocation),
            "defectLocDesc":  this.domain.queryData.defectLocDesc,
            "queryLbu":       this.domain.queryData.usingChildren
        };
        this.defectLocationToDefectRelationQueryService.getDefectLocationList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('DefectLocationList: ', data);
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = lodash.get(data, 'defectLocationList', []);
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }
    
    openDefectLocationFindForm() {
        this.defectLocationFindFormComponent.showFindForm("NC",false);
    }

    defectLocationFindFormOkClicked(rows) {
        this.domain.queryData.defectLocation = rows[0].defectLocation;
        this.domain.queryData.defectLocDesc = rows[0].defectLocDesc;
    }
}
