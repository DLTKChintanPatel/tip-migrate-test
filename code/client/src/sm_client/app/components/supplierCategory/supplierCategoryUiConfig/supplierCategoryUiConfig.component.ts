import { Component, OnDestroy, OnInit } from "@angular/core";
// MIGRATION: Replacing UI-Router with NavigationService
// import { UIRouter } from "@uirouter/core";
import { NavigationService } from "../../../../../../services/navigation.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierCategoryDomain } from "../supplierCategory.domain";
import { SupplierCategoryService } from "../supplierCategory.service";
import { SupplierCategoryCommonController } from "../supplierCategoryCommon.controller";

@Component({
	selector: 'supplier-category-ui-config',
    templateUrl: './supplierCategoryUiConfig.html'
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
