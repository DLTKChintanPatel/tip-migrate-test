import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../common/dataservice/angularDataService.service";
import DataService from "../../common/dataservice/dataService";
import { BaseSupplierRequestDTO } from "../../common/dataservice/dto/baseSupplierRequestDTO.model";
import { pwAdminRequestDTO } from "../../common/dataservice/dto/pwAdminRequestDTO.model";
import { SrCategoryListRequestDTO } from "../../common/dataservice/dto/srCategoryListRequestDTO.model";
import { SrCategoryRequestDTO } from "../../common/dataservice/dto/srCategoryRequestDTO.model";
import { SupplierSiteCodeRequestDTO } from "../../common/dataservice/dto/supplierSiteCodeRequestDTO.model";

@Injectable({
    providedIn: "root"
})
export class SupplierMasterService {
    constructor ( private dataService: DataService, private angularDataService: AngularDataService ) {
    }

    getSrSetup(params: SrCategoryRequestDTO) {
        return this.angularDataService.getSrSetup(params).pipe(map(result => result.body));
    }

    getSupplierSites(params: SupplierSiteCodeRequestDTO) {
        return this.angularDataService.getSupplierSites(params).pipe(map(result => result.body));
    }

    getSupplierList(params: SrCategoryListRequestDTO) {
        return this.angularDataService.getSupplierList(params).pipe(map(result => result.body));
    }

    reactivateSupplier(params: BaseSupplierRequestDTO) {
        return this.angularDataService.reactivateSupplier(params).pipe(map(result => result.body));
    }

    getDmPwAdmin(params: pwAdminRequestDTO) {
        return this.angularDataService.getDmPwAdmin(params).pipe(map(result => result.body));
    }

    deleteSmRecord(params: BaseSupplierRequestDTO) {
        return this.angularDataService.deleteSmRecord(params).pipe(map(result => result.body));
    }

}