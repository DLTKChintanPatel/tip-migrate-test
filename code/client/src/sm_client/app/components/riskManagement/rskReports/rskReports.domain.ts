import { Injectable, signal } from "@angular/core";
import { DomainInterface } from "../../../interfaces/domain.interface";
import { UserData } from "src/sm_client/app/common/user/user";

@Injectable({
    providedIn: 'root',
})

export class RskReportsDomain implements DomainInterface {
    businessUnit: string;
    supplierRestrictionObj: any;
    readonly activeRskTypes = signal<string[]>([]);
    readonly allRskTypes = signal<string[]>([]);

    constructor () {
        this.clear();
    }

    onBusinessUnitUpdated(userData: UserData) {
        this.businessUnit = userData.businessUnit;
    }

    shouldClear(userData: UserData): boolean {
        return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear() {
        this.businessUnit = null;
        this.supplierRestrictionObj = null;
        this.activeRskTypes.set([]);
        this.allRskTypes.set([]);
    }
}