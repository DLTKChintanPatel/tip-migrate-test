import { Router } from '@angular/router';
import BaseComponentController from '../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SupplierCategoryDomain } from './supplierCategory.domain';
import { SupplierCategoryService } from './supplierCategory.service';

export class SupplierCategoryCommonController extends BaseComponentController {
    
    constructor(public name: string, public domain: SupplierCategoryDomain, public supplierCategoryService: SupplierCategoryService, public tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
    }
}