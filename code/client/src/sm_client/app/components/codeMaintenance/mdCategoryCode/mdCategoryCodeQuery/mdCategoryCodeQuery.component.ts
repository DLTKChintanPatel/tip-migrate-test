import { MDCategoryCodeQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/mdCategoryCodeQueryRequestDTO.model';
import { MDCategoryCodeQueryService } from './mdCategoryCodeQuery.service';
import {MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import { MDCategoryCodeCommonController } from '../mdCategoryCodeCommon.controller';
import { Component, OnInit, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MDCategoryCodeDomain } from '../mdCategoryCode.domain';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
	selector: 'mdcategory-code-query',
	templateUrl: './mdCategoryCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MDCategoryCodeQuery extends MDCategoryCodeCommonController implements OnInit, OnDestroy {
    mdCategoryCodeQueryService: MDCategoryCodeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: MDCategoryCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    constructor(mdCategoryCodeQueryService: MDCategoryCodeQueryService, angularDataService: AngularDataService, mdCategoryCodeDomain: MDCategoryCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, protected router: Router) {
        super("mdCategoryCodeQuery",mdCategoryCodeQueryService, angularDataService,messageDialogBoxService, navigationService, mdCategoryCodeDomain, tipSharedService, router);

        this.mdCategoryCodeQueryService = mdCategoryCodeQueryService;
        this.angularDataService = angularDataService;
        this.domain = mdCategoryCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        this.setAccess();
    }

    ngOnInit(): void {
        super.onInit();
        if (this.navigationService.getCurrentParams().module) {
            this.domain.module = this.navigationService.getCurrentParams().module;
        }
        this.setAppliesToCheckBox();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    performQuery(){
        let params : MDCategoryCodeQueryRequestDTO = {
            "category":     this.domain.queryData.category,
            "categoryDesc": this.domain.queryData.categoryDesc,
            "businessUnit": this.domain.businessUnit,
            "RStatus":      this.domain.active ? "A" : "I",
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.convertBooleanQueryDataToString(params, this.domain.booleanFields);
        this.mdCategoryCodeQueryService.getGCategoryList(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.gCategoryList ? data.gCategoryList : [];
                    this.domain.firstLoad = true;
                    this.domain.currentSelectedRecord = null;
                    this.navigate(['/app/codemaintenance/mdcategorycode/mdcategorycodelist']);
                }
            });
    }

    convertBooleanQueryDataToString(params, booleanFields) {
        booleanFields.forEach(dataField => {
            params[dataField] = this.domain.queryData[dataField] != null ?  (this.domain.queryData[dataField] ? 'T' : 'F') : null;
        });
    }

    clear() {
        this.domain.active = true;
        this.domain.clearQueryData();
        this.setAppliesToCheckBox();
    }

    setAppliesToCheckBox() {
        switch (this.domain.module) {
            case "CA":
                this.domain.queryData.appliesToCa = true;
                break;
            case "APQ":
                this.domain.queryData.appliesToApq = true;
                break;
            case "CM":
                this.domain.queryData.appliesToCm = true;
                break;
            case "SFE":
                this.domain.queryData.appliesToSfe = true;
                break;
        }
    }

    // Event handlers for template bindings
    onCategoryChange(value: string): void {
        this.domain.queryData.category = value;
    }

    onCategoryDescChange(value: string): void {
        this.domain.queryData.categoryDesc = value;
    }

    onActiveChange(event: any): void {
        this.domain.active = event.value;
    }

    onUsingChildrenChange(event: any): void {
        this.domain.queryData.usingChildren = event.value;
    }

    onAppliesToChange(field: string, event: any): void {
        triStateCheckBoxToggled(event);
        this.domain.queryData[field] = event.value;
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
