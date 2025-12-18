import { Component, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AssetCategoryFormViewService } from './assetCategoryFormView.service';
import { AssetCategoryDomain } from '../assetCategory.domain';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController, { StateTransitionInfo } from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GtCategoryResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtCategoryResponseDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
@Component({
    selector: 'asset-category-form-view',
    templateUrl: './assetCategoryFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        GenericCodeMaintenanceFormViewComponent,
        FormsModule,
        CapitalizeDirective
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AssetCategoryFormView extends BaseComponentController implements OnInit, OnDestroy {
    record = signal<GtCategoryResponseDTO>({});

    readOnly = computed<boolean>(() => {
        const record = this.record();
        return this.domain.viewOnlySignal()
            || (objectIsEmpty(record) && !this.domain.newRecordSignal());
    });

    codeMaintenanceFormViewComponent = viewChild(GenericCodeMaintenanceFormViewComponent);

    constructor(readonly assetCategoryFormViewService: AssetCategoryFormViewService, readonly angularDataService: AngularDataService,
        readonly domain: AssetCategoryDomain,
        readonly navigationService: NavigationService, readonly tipSharedService: TipSharedService, router: Router) {
        super("assetCategoryFormView", angularDataService, navigationService, domain, tipSharedService, router);
    }
    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    validationCheck() {
        const record = this.record();
        if (!record.category || !record.category.trim()) {
            this.showMessageBox(this.lang().ENTER_CATEGORY_CODE, MESSAGE_DIALOG_BOX.OK).then(() => {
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
        const record = this.record();
        let params = {
            "isNew":        this.domain.isNewRecord(),
            "businessUnit": this.userData.businessUnit,
            "category":     record.category,
            "categoryDesc": record.categoryDesc || "",
            "status":       "A"
        };
        this.assetCategoryFormViewService.saveUpdateAssetCategory(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    warningMessage = warningMessage.replace("%1%", this.lang().ASSET_CATEGORY);
                    this.showMessageBox(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    const formViewComp = this.codeMaintenanceFormViewComponent();
                    if (formViewComp) {
                        formViewComp.updateRecordInGrid(data, this.filterBy.bind(this));
                        formViewComp.changeRecordTo(data);
                    }
                    this.domain.clearFlags();
                }
            });
    }

    filterBy(record: GtCategoryResponseDTO, item: GtCategoryResponseDTO) {
        return item.category == record.category;
    }

    cleanup(eventType: string, transitionInfo?: StateTransitionInfo) {
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                if (this.domain.isRecordEdited() && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.showMessageBox(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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

    onRecordPropertyChange(property: string, value: any) {
        this.record.update(r => {
            r[property] = value;
            return r;
        });
        const formViewComp = this.codeMaintenanceFormViewComponent();
        if (formViewComp) {
            formViewComp.recordIsEdited();
        }
    }

    recordChanged(record: GtCategoryResponseDTO) {
        this.record.set(record);
    }
}
