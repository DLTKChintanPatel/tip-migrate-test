'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {IpMasterRelationService} from './ipMasterRelation.service';
import {IpMasterRelationDomain} from './ipMasterRelation.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { OperationFindFormComponent, OperationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { IpMasterRelationCommonController } from './ipMasterRelationCommon.controller';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { InfoDrilldownRequestDTO } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'ip-master-relation',
    templateUrl: './ipMasterRelation.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceHeaderButtonRowComponent,
    GenericCodeMaintenanceTabsComponent,
    FormsModule,
    CommonModule,
    PartNumberFindFormComponent,
    OperationFindFormComponent,
    LanguageOptionsComponent,
    TipInfoDrilldownComponent,
    TipAttributeDirectivesModule
  ],
    
  })
export class IpMasterRelation extends IpMasterRelationCommonController implements OnInit, OnDestroy{
    ipMasterRelationService: IpMasterRelationService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: IpMasterRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    statusFieldName: string;
    
    @ViewChild(OperationFindFormComponent) set operationFindFormComponentInit(element: OperationFindFormComponent) {
        this.domain.operationFindFormComponent.componentSetter(element);
    }
    
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormComponentInit(element: PartNumberFindFormComponent) {
        this.domain.partNumberFindFormComponent.componentSetter(element);
    }
    @ViewChild(TipInfoDrilldownComponent) infoDrilldown: TipInfoDrilldownComponent;
    constructor(ipMasterRelationService: IpMasterRelationService,
        ipMasterRelationDomain: IpMasterRelationDomain, tipSharedService: TipSharedService, router: Router) {
        super("ipMasterRelation", ipMasterRelationService, ipMasterRelationDomain, tipSharedService, router);

        this.domain = ipMasterRelationDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.ipMasterRelationService = ipMasterRelationService;
        // Removed UI-Router reference - replaced with NavigationService
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.statusFieldName = "rStatus";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].IP_MASTER_RELATION);
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(false,true);
                }
            });
    }

    deleteSelectedRecord() {
        this.deleteOrReactivateSelectedRecord(true,false);
    }

    deleteOrReactivateSelectedRecord(isDeleting: boolean, isReactivating: boolean) {
        this.saveDataToDb(isDeleting, isReactivating);
        this.headerButtonRowComponent.removeFromGrid();
        this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
    }

    openOperationFindForm() {
        this.domain.lookupParams = {
            "unsetAll":  true,
            "appliesTo": [ "APPLIES_TO_IP" ]
        };
        this.domain.operationFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    openPartFindForm() {
        if (!this.partNumberDisabled) { 
            this.domain.partNumberFindFormComponent.loadComponent().then(component => {
                component.showFindForm();
            });
        }
    }

    partNumberDrillDownOpen() {
        this.showInfoDrilldownFrom(this.domain.currentSelectedRecord.partNumber, this.vari[0].PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER);
    }

    showInfoDrilldownFrom(fieldData, caption: string, type) {
        if (!isNullOrEmpty(fieldData) && type != null) {
            let params : InfoDrilldownRequestDTO = {
                "drilldownValue": fieldData,
                "businessUnit":   this.userData.businessUnit,
                "drilldownType":  type
            };
            this.infoDrilldown.showInfoDrilldown(caption, params);
        }
    }
}
