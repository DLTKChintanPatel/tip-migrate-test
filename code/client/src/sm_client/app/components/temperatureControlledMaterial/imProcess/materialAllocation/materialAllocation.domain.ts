import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})
export class MaterialAllocationDomain implements DomainInterface {
    metarialAllocationEdited: boolean;
    upperGridData: any[];
    lowerGridData: any[];
    currentUpperSelectedRecord: any;
    currentLowerSelectedRecord: any;
    unassignedMap: any;
    assignedMap: any;
    scrappedMap: any;
    allocCount: number;
    isScreenReadOnly: boolean;
    canSubmit: boolean;
    constructor() {
        this.clear();
    }
    onBusinessUnitUpdated(userData: any) {
        throw new Error("Method not implemented.");
    }
    shouldClear(userData: any): boolean {
        throw new Error("Method not implemented.");
    }

    clear() {
        this.metarialAllocationEdited = false;
        this.upperGridData = [];
        this.lowerGridData = [];
        this.currentUpperSelectedRecord = {};
        this.currentLowerSelectedRecord = {};
        this.unassignedMap = {};
        this.assignedMap = {};
        this.scrappedMap = {};
        this.allocCount = 0;
        this.isScreenReadOnly = false;
        this.canSubmit = false;
    }
}

