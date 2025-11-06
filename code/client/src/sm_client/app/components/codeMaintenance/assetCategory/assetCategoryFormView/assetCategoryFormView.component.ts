import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AssetCategoryFormViewService } from './assetCategoryFormView.service';
import { AssetCategoryDomain } from '../assetCategory.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController, { StateTransitionInfo } from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GtCategoryResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtCategoryResponseDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
@Component({
    selector: 'asset-category-form-view',
    templateUrl: './assetCategoryFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceFormViewComponent,
    FormsModule,
    CommonModule,
    CapitalizeDirective
  ]
})
export class AssetCategoryFormView extends BaseComponentController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    domain: AssetCategoryDomain;
    navigationService: NavigationService;
    record: GtCategoryResponseDTO;
    vari: any[];
    readOnly: boolean;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    constructor(private assetCategoryFormViewService: AssetCategoryFormViewService, angularDataService: AngularDataService,
        assetCategoryDomain: AssetCategoryDomain, private messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("assetCategoryFormView", angularDataService, navigationService, assetCategoryDomain, tipSharedService, router);
        this.domain = assetCategoryDomain;
        this.angularDataService = angularDataService;
        this.record = {};
    }
    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    validationCheck() {
        if (!this.record.category || !this.record.category.trim()) {
            this.messageDialogBoxService.show(this.vari[0].ENTER_CATEGORY_CODE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus('category');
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
            "isNew":        this.domain.newRecord,
            "businessUnit": this.userData.businessUnit,
            "category":     this.record.category,
            "categoryDesc": this.record.categoryDesc || "",
            "status":       "A"
        };
        this.assetCategoryFormViewService.saveUpdateAssetCategory(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('saveUpdateAssetCategory: ', data);
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    warningMessage = warningMessage.replace("%1%", this.vari[0].ASSET_CATEGORY);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(data, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(data);
                    this.domain.clearFlags();
                }
            });
    }
    filterBy(record: GtCategoryResponseDTO, item: GtCategoryResponseDTO) {
        return item.category == record.category;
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
    recordChanged(record: GtCategoryResponseDTO) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }
}
