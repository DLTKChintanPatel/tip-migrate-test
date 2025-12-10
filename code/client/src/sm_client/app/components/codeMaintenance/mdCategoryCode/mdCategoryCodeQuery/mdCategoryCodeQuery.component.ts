import { MDCategoryCodeQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/mdCategoryCodeQueryRequestDTO.model';
import { MDCategoryCodeQueryService } from './mdCategoryCodeQuery.service';
import {MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import { MDCategoryCodeCommonController } from '../mdCategoryCodeCommon.controller';
import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, signal, computed } from '@angular/core';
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
import { CategoryCodeQueryData } from 'src/sm_client/app/interfaces/categoryCodeQuery.interface';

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

    queryData = signal<CategoryCodeQueryData>({
        category: null,
        categoryDesc: null,
        usingChildren: false,
        appliesToCa: undefined,
        appliesToApq: undefined,
        appliesToFme: undefined,
        appliesToRsk: undefined,
        appliesToCm: undefined,
        appliesToSfe: undefined
    });

    activeStatus = signal<boolean>(true);
    isSearching = signal<boolean>(false);

    hasSearchCriteria = computed(() => {
        const data = this.queryData();
        return !!(data.category || data.categoryDesc);
    });

    canSearch = computed(() =>
        this.hasSearchCriteria() && !this.isSearching()
    );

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
        this.initializeQueryData();

        if (this.navigationService.getCurrentParams().module) {
            this.domain.module = this.navigationService.getCurrentParams().module;
        }
        this.setAppliesToCheckBox();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    private initializeQueryData(): void {
        if (this.domain.queryData) {
            this.queryData.set({
                category: this.domain.queryData.category,
                categoryDesc: this.domain.queryData.categoryDesc,
                usingChildren: this.domain.queryData.usingChildren,
                appliesToCa: this.domain.queryData.appliesToCa === null ? undefined : this.domain.queryData.appliesToCa,
                appliesToApq: this.domain.queryData.appliesToApq === null ? undefined : this.domain.queryData.appliesToApq,
                appliesToFme: this.domain.queryData.appliesToFme === null ? undefined : this.domain.queryData.appliesToFme,
                appliesToRsk: this.domain.queryData.appliesToRsk === null ? undefined : this.domain.queryData.appliesToRsk,
                appliesToCm: this.domain.queryData.appliesToCm === null ? undefined : this.domain.queryData.appliesToCm,
                appliesToSfe: this.domain.queryData.appliesToSfe === null ? undefined : this.domain.queryData.appliesToSfe
            });
        }

        this.activeStatus.set(this.domain.active !== undefined ? this.domain.active : true);
    }

    onQueryDataChange(property: string, event: any, isCheckbox: boolean = false): void {
        if (isCheckbox) {
            this.checkBoxToggled(event);
            const value = event.component.option("value");
            this.updateQueryDataProperty(property, value);
        } else {
            const value = event?.target ? event.target.value : event;
            this.updateQueryDataProperty(property, value);
        }
    }

    private updateQueryDataProperty(property: string, value: any): void {
        this.queryData.update(current => ({
            ...current,
            [property]: value
        }));
    }

    onActiveStatusChange(value: boolean): void {
        this.activeStatus.set(value);
    }

    performQuery(): void {
        this.isSearching.set(true);
        this.syncToDomain();

        const data = this.queryData();
        let params: MDCategoryCodeQueryRequestDTO = {
            "category": data.category,
            "categoryDesc": data.categoryDesc,
            "businessUnit": this.domain.businessUnit,
            "RStatus": this.activeStatus() ? "A" : "I",
            "queryLbu": data.usingChildren
        };

        this.convertBooleanQueryDataToString(params, this.domain.booleanFields);

        this.mdCategoryCodeQueryService.getGCategoryList(params)
            .subscribe({
                next: (data) => {
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.originalGridData = data.gCategoryList ? data.gCategoryList : [];
                        this.domain.firstLoad = true;
                        this.domain.currentSelectedRecord = null;
                        this.navigate(['/app/codemaintenance/mdcategorycode/mdcategorycodelist']);
                    }
                    this.isSearching.set(false);
                },
                error: (error) => {
                    console.error('Query failed:', error);
                    this.messageDialogBoxService.show('Query failed. Please try again.', MESSAGE_DIALOG_BOX.OK);
                    this.isSearching.set(false);
                }
            });
    }

    private syncToDomain(): void {
        const data = this.queryData();

        this.domain.queryData.category = data.category;
        this.domain.queryData.categoryDesc = data.categoryDesc;
        this.domain.queryData.usingChildren = data.usingChildren;
        this.domain.queryData.appliesToCa = data.appliesToCa;
        this.domain.queryData.appliesToApq = data.appliesToApq;
        this.domain.queryData.appliesToFme = data.appliesToFme;
        this.domain.queryData.appliesToRsk = data.appliesToRsk;
        this.domain.queryData.appliesToCm = data.appliesToCm;
        this.domain.queryData.appliesToSfe = data.appliesToSfe;
        this.domain.active = this.activeStatus();
    }

    convertBooleanQueryDataToString(params, booleanFields) {
        const data = this.queryData();
        booleanFields.forEach(dataField => {
            params[dataField] = data[dataField] != null ? (data[dataField] ? 'T' : 'F') : null;
        });
    }

    clear(): void {
        this.queryData.set({
            category: null,
            categoryDesc: null,
            usingChildren: false,
            appliesToCa: undefined,
            appliesToApq: undefined,
            appliesToFme: undefined,
            appliesToRsk: undefined,
            appliesToCm: undefined,
            appliesToSfe: undefined
        });

        this.activeStatus.set(true);
        this.syncToDomain();
        this.domain.clearQueryData();
        this.domain.active = true;
        this.setAppliesToCheckBox();
    }

    setAppliesToCheckBox(): void {
        switch (this.domain.module) {
            case "CA":
                this.queryData.update(q => ({ ...q, appliesToCa: true }));
                break;
            case "APQ":
                this.queryData.update(q => ({ ...q, appliesToApq: true }));
                break;
            case "CM":
                this.queryData.update(q => ({ ...q, appliesToCm: true }));
                break;
            case "SFE":
                this.queryData.update(q => ({ ...q, appliesToSfe: true }));
                break;
        }
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
