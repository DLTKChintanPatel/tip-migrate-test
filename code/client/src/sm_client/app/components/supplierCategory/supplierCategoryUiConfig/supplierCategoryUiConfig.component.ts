import { RouterModule } from '@angular/router';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierCategoryDomain } from "../supplierCategory.domain";
import { SupplierCategoryService } from "../supplierCategory.service";
import { SupplierCategoryCommonController } from "../supplierCategoryCommon.controller";
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';

@Component({
	selector: 'supplier-category-ui-config',
    templateUrl: './supplierCategoryUiConfig.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        LanguageOptionsComponent
    ]
})
export class SupplierCategoryUiConfigComponent extends SupplierCategoryCommonController implements OnInit, OnDestroy {
    languageOptionClassName: string;
    constructor(supplierCategoryService: SupplierCategoryService, supplierCategoryDomain: SupplierCategoryDomain, 
            navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("supplierCategoryUiConfig", supplierCategoryDomain, supplierCategoryService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.languageOptionClassName = "pull-right form-inline";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
