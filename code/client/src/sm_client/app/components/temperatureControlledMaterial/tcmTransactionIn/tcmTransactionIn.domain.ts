import { Injectable } from "@angular/core";
import { GtLocationResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtLocationResponseDTO.model";
import { SupplierRestrictionObj } from "src/sm_client/app/types/tipBasicTypes";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

@Injectable({
    providedIn: 'root'
})
export class TcmTransactionInDomain implements DomainInterface {
    userData: any,
    supplierRestrictionObj: SupplierRestrictionObj,
    supplierRestricted: boolean,
    mapSource: any,
    gtLocationList: GtLocationResponseDTO[],
    gridSettings: any;

    constructor() { };

    onBusinessUnitUpdated(userData: any) {
        this.setUserData(userData);
    }

    setUserData(userData: any) {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit != userData.businessUnit);
    }

    clear() {
    }
}