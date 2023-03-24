import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseSupplierRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseSupplierRequestDTO.model";
import { GVendorRequestDTO } from "src/sm_client/app/common/dataservice/dto/gVendorRequestDTO.model";
import { SmCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/smCreateOrUpdateRequestDTO.model";

@Injectable({
    providedIn: "root"
})
export class SmCurrentRatingService {
    constructor ( private angularDataService: AngularDataService) {
    }

    getCurrentRating(params: BaseSupplierRequestDTO) {
        return this.angularDataService.getCurrentRating(params).pipe(map(result => result.body));
    }

    getGVendor(params: GVendorRequestDTO) {
        return this.angularDataService.getGVendor(params).pipe(map(result => result.body));
    }

    saveSmGeneral(params: SmCreateOrUpdateRequestDTO) {
        return this.angularDataService.saveSmRecord(params).pipe(map(result => result.body));
    }

}