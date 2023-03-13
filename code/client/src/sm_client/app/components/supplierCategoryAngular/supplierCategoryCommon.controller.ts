import $log from 'hlog';
import lodash from 'lodash';
import BaseComponentController from '../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SupplierCategoryDomain } from './supplierCategory.domain';
import { SupplierCategoryService } from './supplierCategory.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

export class SupplierCategoryCommonController extends BaseComponentController {
    getGoingToState(): any {
        throw new Error('Method not implemented.');
    }
    angularDataService: AngularDataService;
    
    constructor(public name: string, public domain: SupplierCategoryDomain, public supplierCategoryService: SupplierCategoryService, public tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
        this.angularDataService = tipSharedService.angularDataService;
    }

    showMessageBox(msg: string, decision: string): Promise<string> {
        return this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage(msg), decision);
    }
}