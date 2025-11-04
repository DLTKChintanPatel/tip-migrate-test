import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AssetCriticalityCodeFormViewService } from './assetCriticalityCodeFormView.service';
import { AssetCriticalityCodeDomain } from '../assetCriticalityCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController, { StateTransitionInfo } from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GtToolCriticalityResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtToolCriticalityResponseDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';
@Component({
    selector: 'asset-criticality-code-form-view',
    templateUrl: './assetCriticalityCodeFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceFormViewComponent,
    FormsModule,
    CommonModule,
    CapitalizeDirective,
    TipTrueFalseValueDirective
  ]
})
export class AssetCriticalityCodeFormView extends BaseComponentController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    domain: AssetCriticalityCodeDomain;
    navigationService: NavigationService;
    record: GtToolCriticalityResponseDTO;
    vari: any[];
    readOnly: boolean;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    priorityArray: string[];

    constructor(private assetCriticalityCodeFormViewService: AssetCriticalityCodeFormViewService, angularDataService: AngularDataService,
        assetCriticalityCodeDomain: AssetCriticalityCodeDomain, private messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("assetCriticalityCodeFormView", angularDataService, navigationService, assetCriticalityCodeDomain, tipSharedService, router);

        this.domain = assetCriticalityCodeDomain;
        this.angularDataService = angularDataService;
        this.record = {};
        this.priorityArray = [ '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10' ];
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck() {
        if (!this.record.toolCriticalityCode || !this.record.toolCriticalityCode.trim()) {
            this.messageDialogBoxService.show(this.vari[0].ENTER_ASSET_CRITICALITY_CODE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus('assetCriticalitycode');
            });
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params = {
            "isNew":               this.domain.newRecord,
            "businessUnit":        this.userData.businessUnit,
            "toolCriticalityCode": this.record.toolCriticalityCode,
            "toolCriticalityDesc": this.record.toolCriticalityDesc,
            "priority":            this.record.priority,
            "status":              "A",
            "isDefault":           this.record.isDefault 
        };

        this.assetCriticalityCodeFormViewService.saveUpdateAssetCriticality(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('saveUpdateAssetCriticalityCode: ', data);
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    warningMessage = warningMessage.replace("%1%", this.vari[0].ASSET_CRITICALITY_CODE);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(data, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(data);
                    if (this.domain.currentSelectedRecord.isDefault == "T") {
                        this.getAllCriticalityCodes();
                    }
                    this.domain.clearFlags();
                }
            });
    }

    getAllCriticalityCodes() {
        let params = {
            "status":       "A",
            "businessUnit": this.userData.businessUnit
        };
        this.assetCriticalityCodeFormViewService.listAssetCriticality(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.toolCriticalities;
                    this.domain.currentRecordIndex = 0;
                    if (this.domain.currentSelectedRecord) {
                        for (let i = 0; i < this.domain.currentGridResults.length; ++i) {
                            if (this.domain.currentGridResults[i].businessUnit == this.domain.currentSelectedRecord.businessUnit &&
                                this.domain.currentGridResults[i].toolCriticalityCode == this.domain.currentSelectedRecord.toolCriticalityCode) {
                                this.domain.currentRecordIndex = i;
                                break;
                            }
                        }
                    }
                }
            });
    }
    
    filterBy(record: GtToolCriticalityResponseDTO, item: GtToolCriticalityResponseDTO) {
        return item.toolCriticalityCode == record.toolCriticalityCode;
    }

    cleanup(eventType: string, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    recordChanged(record: GtToolCriticalityResponseDTO) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }
}
