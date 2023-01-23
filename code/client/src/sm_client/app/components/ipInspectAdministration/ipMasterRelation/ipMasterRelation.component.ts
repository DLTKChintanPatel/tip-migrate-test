// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {IpMasterRelationService} from './ipMasterRelation.service';
import {IpMasterRelationDomain} from './ipMasterRelation.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { OperationFindFormComponent, OperationFindFormEvent } from '../../common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from '../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { IpMasterRelationCommonController } from './ipMasterRelationCommon.controller';
import { TipInfoDrilldownComponent } from '../../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { InfoDrilldownRequestDTO } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';

@Component({
	selector: 'ip-master-relation',
    templateUrl: './ipMasterRelation.html'
  })
export class IpMasterRelation extends IpMasterRelationCommonController implements OnInit, OnDestroy{
    ipMasterRelationService: IpMasterRelationService;
    dataService: DataService;
    vari: any[];
    domain: IpMasterRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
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
        ipMasterRelationDomain: IpMasterRelationDomain, tipSharedService: TipSharedService) {
        super("ipMasterRelation", ipMasterRelationService, ipMasterRelationDomain, tipSharedService);

        this.domain = ipMasterRelationDomain;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.ipMasterRelationService = ipMasterRelationService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = tipSharedService.uiRouter;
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
        this.lookupParams = {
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

    partNumberFindFormGridClickOK(rowData: PartNumberFindFormEvent) {
        if (rowData && rowData[0].partNumber) {
            this.domain.currentSelectedRecord.partNumber = rowData[0].partNumber;
        }
    }

    selectOperationFind(selectRow: OperationFindFormEvent) {
        if (selectRow && selectRow.length > 0) {
            this.domain.currentSelectedRecord.operationCode = selectRow[0].operationCode;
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
