import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";


@Injectable({
    providedIn: 'root'
})
export class SourceCreateService {
    constructor(private angularDataService: AngularDataService) {}

    getSIConfig(params) {
        return this.angularDataService.getSIConfig(params).pipe(
            map(response => response.body)
        )
    }

    getSiPwAdmin(params) {
        return this.angularDataService.getSiPwAdmin(params).pipe(
            map(response => response.body)
        )
    }

    getSupplierDefaultContacts(params) {
        return this.angularDataService.getSupplierDefaultContacts(params).pipe(
            map(response => response.body)
        )
    }


    getSupplierName(params) {
        return this.angularDataService.getSupplierName(params).pipe(
            map(response => response.body)
        )
    }



    getSIRecord(params) {
        return this.angularDataService.getSIRecord(params).pipe(
            map(response => response.body)
        )
    }


    setSICreate(params) {
        return this.angularDataService.setSICreate(params).pipe(
            map(response => response.body)
        )
    }

    validatePO(params) {
        return this.angularDataService.validatePO(params).pipe(
            map(response => response.body)
        )
    }

    getSiIdentiData(params) {
        return this.angularDataService.getSiIdentiData(params).pipe(
            map(response => response.body)
        )
    }

    getPoNumberList(params) {
        return this.angularDataService.getPoNumberList(params);
    }


    getItemMaster(params) {
        return this.angularDataService.getItemMaster(params).pipe(
            map(response => response.body)
        )
    }




}