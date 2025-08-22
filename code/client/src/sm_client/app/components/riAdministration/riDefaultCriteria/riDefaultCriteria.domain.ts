// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DomainEventTypes} from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { RiCriteria } from 'src/sm_client/app/common/dataservice/domain/riCriteria.model';
import { RiSetup } from 'src/sm_client/app/common/dataservice/domain/riSetup.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DomainInterface } from "../../../interfaces/domain.interface";

export type RiDefaultCriteriaDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class RiDefaultCriteriaDomain implements DomainInterface {
   
    recordEdited: boolean;
    businessUnit: string;
    dataGrid: GridComponent;
    buIndependent: boolean;
    menuAccessKey: string;
    viewOnly: boolean;
    riSetup: RiSetup;
    critRecord: ExtendedRiCriteria;
    allAttachmentBarSettings: TipAttachmentSettings[];
    recordCreationInProcess: boolean;
    allAttachmentBar: TipAttachmentBarComponent[];

    constructor () {
       
        this.buIndependent = false;
        
        // Set your menu access param key here
        this.menuAccessKey = 'RIfrmRiDefaultCriteria70';
    }

    clear() {

    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    isBuIndependent() {
        return this.buIndependent;
    }

    getMenuAccessKey() {
        return this.menuAccessKey;
    }

    clearFlags() {
        this.recordEdited = false;
    }

    getNewRecord(userData: any) {
        return {
            "whoModified": userData.loginId
        };
    }

    setDataGrid(dataGrid: GridComponent) {
        this.dataGrid = dataGrid;
    }

    getDataGrid() {
        return this.dataGrid;
    }

    setViewOnly(viewOnly: boolean) {
        this.viewOnly = viewOnly;
    }

    isViewOnly() {
        return this.viewOnly;
    }

    setRecordEdited(recordEdited: boolean) {
        this.recordEdited = recordEdited;
    }

    isRecordEdited() {
        return this.recordEdited;
    }

}

export type RiCriteriaMultiTypeKeys = 'target' | 'bilateralTolerance' | 'negativeTolerance' | 'positiveTolerance'
| 'specMin' | 'specMax';

export type RiCriteriaAttachmentsType = {
    isVisibleAttachmentRevised?: string,
    isDmAttachmentRevised?: string,
    isInstAttachmentRevised?: string
};

export interface ExtendedRiCriteria extends Omit<RiCriteria, RiCriteriaMultiTypeKeys>,RiCriteriaAttachmentsType {
    'target'?: string | number;
    'bilateralTolerance'?: number | string;
    'negativeTolerance'?: number | string;
    'positiveTolerance'?: number | string;
    'specMin'?: number | string;
    'specMax'?: number | string;
}

export type LabelValueType = { label: string; value: string; }[];

