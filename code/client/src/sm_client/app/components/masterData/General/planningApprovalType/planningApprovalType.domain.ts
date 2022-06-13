// LINT_TAG 9D5891440444B1427FD0B7858DDED226C1F1EF8A8B4D8BD606F8FCA904242B25
'use strict';

import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { GPlanningApprovalType } from "src/sm_client/app/common/dataservice/domain/gPlanningApprovalType.model";

interface QueryModel {
    active: boolean,
    usingChildren: boolean,
    approvalType: string,
    approvalDesc: string,
    approvalGroup: string,
    requireCompleteCm?: boolean
}

export type PlanningApprovalTypeEventType = "APPROVAL_TYPE_RECORD_CHANGED" | "APPROVAL_TYPE_DELETED"
    | "APPROVAL_TYPE_ACCEPT"
    | "APPROVAL_TYPE_CANCEL"
    | "APPROVAL_TYPE_ADD";

@Injectable({
    providedIn: "root"
})
export class PlanningApprovalTypeDomain extends EventQueueService<PlanningApprovalTypeEventType, any> implements DomainInterface {
    recordEdited: boolean;
    newRecord: boolean;
    gridData: GPlanningApprovalType[];
    currentRecordIndex: number;
    currentSelectedRecord: GPlanningApprovalType;
    screenIsViewOnly: boolean;
    relationDataEdited: boolean;
    queryModel: QueryModel;
    userData: any;
    disableBtn: { First: boolean; Prev: boolean; Next: boolean; Last: boolean; New: boolean; Delete: boolean; Accept: boolean; Cancel: boolean; Reactive: boolean; };
    hideBtn: { New: boolean; Delete: boolean; Accept: boolean; Cancel: boolean; Reactive: boolean; };
    visibleItems: GPlanningApprovalType[];
    isActiveQuery: any;
    recordList: any;
    btnDisabled: any;
    formMode: string;
    gridSettings: any;

    constructor() {
        super();
        this.resetDomain();
    }

    onBusinessUnitUpdated(userData: any) {
        this.resetDomain();
        this.setUserData(userData);
    }

    shouldClear(userData: any): boolean {
        return this.userData && userData && this.userData.businessUnit != userData.businessUnit;
    }

    clear() {
        this.recordEdited = false;
        this.newRecord = false;
        this.gridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.screenIsViewOnly = false;
        this.relationDataEdited = false;
        this.resetQueryModel();
    }

    setUserData(data) {
        this.userData = data;
    }

    resetDomain() {
        this.disableBtn = {
            "First": true,
            "Prev": true,
            "Next": true,
            "Last": true,
            "New": true,
            "Delete": true,
            "Accept": true,
            "Cancel": true,
            "Reactive": true
        };

        this.hideBtn = {
            "New": false,
            "Delete": false,
            "Accept": false,
            "Cancel": false,
            "Reactive": true
        };

        this.gridData = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
        this.visibleItems = [];

        this.resetQueryModel();
    }

    setQueryModeBtnState() {
        this.disableBtn = {
            "First": true,
            "Prev": true,
            "Next": true,
            "Last": true,
            "New": false,
            "Delete": true,
            "Accept": true,
            "Cancel": true,
            "Reactive": true
        };
    }

    setBrowseModeBtnState() {
        let index = this.currentRecordIndex;
        this.hideBtn.New = !this.isActiveQuery;
        this.hideBtn.Delete = !this.isActiveQuery;
        this.hideBtn.Accept = !this.isActiveQuery;
        this.hideBtn.Cancel = !this.isActiveQuery;
        this.hideBtn.Reactive = this.isActiveQuery;

        if (this.visibleItems.length > 1) {
            this.disableBtn = {
                "First": index == 0,
                "Prev": index == 0,
                "Next": index == (this.visibleItems.length - 1),
                "Last": index == (this.visibleItems.length - 1),

                "New": false,

                "Delete": (this.visibleItems.length == 0)
                    || (this.currentRecordIndex == -1)
                    || (!this.currentSelectedRecord)
                    || (this.currentSelectedRecord.rStatus == 'I')
                    || (this.currentSelectedRecord.businessUnit != this.userData.businessUnit),

                "Accept": true,
                "Cancel": true,
                "Reactive": (this.currentRecordIndex == -1)
                    || (!this.currentSelectedRecord)
                    || (this.currentSelectedRecord.rStatus == 'A')
                    || (this.currentSelectedRecord.businessUnit != this.userData.businessUnit)
            };
        } else {
            this.disableBtn = {
                "First": true,
                "Prev": true,
                "Next": true,
                "Last": true,

                "New": false,

                "Delete": (this.visibleItems.length == 0)
                    || (this.currentRecordIndex == -1)
                    || (!this.currentSelectedRecord)
                    || (this.currentSelectedRecord.rStatus == 'I')
                    || (this.currentSelectedRecord.businessUnit != this.userData.businessUnit),
                "Accept": true,
                "Cancel": true,
                "Reactive": (this.visibleItems.length == 0)
                    || (this.currentRecordIndex == -1)
                    || (!this.currentSelectedRecord)
                    || (this.currentSelectedRecord.rStatus == 'A')
                    || (this.currentSelectedRecord.businessUnit != this.userData.businessUnit)
            };
        }
    }

    setEditModeBtnState() {
        this.disableBtn = {
            "First": true,
            "Prev": true,
            "Next": true,
            "Last": true,
            "New": true,
            "Delete": true,
            "Accept": false,
            "Cancel": false,
            "Reactive": true
        };
    }

    resetQueryModel() {
        this.queryModel = {
            "active": true,
            "approvalType": '',
            "approvalDesc": '',
            "approvalGroup": '',
            "requireCompleteCm": undefined,
            "usingChildren": false
        };
    }

    recordUpdated(row) {
        let index = this.gridData.indexOf(this.currentSelectedRecord);
        this.gridData[index] = row;
        this.visibleItems[this.currentRecordIndex] = row;
        this.currentSelectedRecord = row;
    }

    recordInserted(row) {
        this.gridData.push(row);
        this.visibleItems.push(row);
        this.currentSelectedRecord = row;
        this.currentRecordIndex = this.visibleItems.length - 1;
    }

    recordDeleted() {
        let index = this.gridData.indexOf(this.currentSelectedRecord);
        this.gridData.splice(index, 1);
        this.visibleItems.splice(this.currentRecordIndex, 1);

        this.currentSelectedRecord = this.visibleItems.length > 0 ?
            this.visibleItems[0] : {};

        this.currentRecordIndex = this.visibleItems.length > 0 ?
            0 : -1;
    }

    updateNavigationButtonState() {
        let total = this.recordList.length;
        this.btnDisabled.first = this.currentSelectedRecord == 0;
    }

    public getGridData(): GPlanningApprovalType[] {
        return this.gridData;
    }

    public setGridData(gridData: GPlanningApprovalType[]): void {
        this.gridData = gridData;
    }

    public getVisibleItems(): GPlanningApprovalType[] {
        return this.visibleItems;
    }

    public setVisibleItems(visibleItems: GPlanningApprovalType[]): void {
        this.visibleItems = visibleItems;
        this.setBrowseModeBtnState();
    }

    public getCurrentSelectedRecord(): GPlanningApprovalType {
        return this.currentSelectedRecord;
    }

    public setCurrentSelectedRecord(currentSelectedRecord: GPlanningApprovalType): void {
        this.currentSelectedRecord = currentSelectedRecord;
        this.setBrowseModeBtnState();
    }

    public getCurrentRecordIndex(): number {
        return this.currentRecordIndex;
    }

    public setCurrentRecordIndex(currentRecordIndex: number): void {
        this.currentRecordIndex = currentRecordIndex;
        this.setBrowseModeBtnState();
    }

    public getGridSettings(): any {
        return this.gridSettings;
    }

    public setGridSettings(gridSettings: any): void {
        this.gridSettings = gridSettings;
    }
}
