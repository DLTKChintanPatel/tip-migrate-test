'use strict';
import { Injectable, signal } from '@angular/core';
import lodash from 'lodash';
import { ReceivingInspectionDomain, ExtendedRIIdentificationRecordDTO, ExtendedLinkedNcDTO } from './receivingInspection.domain';
import { RiTransactDTO } from '../../common/dataservice/dto/riTransactDTO.model';
import { RICriteriaRecordDTO } from 'src/sm_client/app/common/dataservice/dto/rICriteriaRecordDTO.model';
import { RiSetup } from 'src/sm_client/app/common/dataservice/domain/riSetup.model';
import { RiRecord } from '../../common/dataservice/domain/riRecord.model';
import { RiPwadmin } from '../../common/dataservice/domain/riPwadmin.model';
import { UserData } from '../../common/user/user';
import { RIIdentificationRecordDTO } from 'src/sm_client/app/common/dataservice/dto/rIIdentificationRecordDTO.model';

// Re-export types from base domain for convenience
export { ExtendedRIIdentificationRecordDTO, ExtendedLinkedNcDTO };

/**
 * Domain service for Receiving Inspection Process components (List, Identification, Criteria, Results).
 * Extends ReceivingInspectionDomain and adds Angular signals for reactive state management.
 *
 * This domain provides signal-based reactive properties for the main RI process components while
 * maintaining compatibility with modal/child components that use the base domain.
 */
@Injectable({
    providedIn: 'root'
})
export class ReceivingInspectionProcessDomain extends ReceivingInspectionDomain {

    // Signal-based reactive wrappers for process components
    // Following guidelines: Only simple flags and arrays, NO complex objects/DTOs
    isScreenReadOnlySignal = signal<boolean>(true);
    readOnlyRiRecordSignal = signal<boolean>(false);
    lockedByOtherSignal = signal<boolean>(false);
    recordIsEditedSignal = signal<boolean>(false);
    isIdentificationTabEditedSignal = signal<boolean>(false);
    isResultsTabEditedSignal = signal<boolean>(false);
    previewCriteriaLoadedSignal = signal<boolean>(false);
    isRecordRefreshingSignal = signal<boolean>(false);
    isPivotGridUpdatedSignal = signal<boolean>(false);
    riHeaderDataRefreshSignal = signal<number>(0);

    // Properties unique to ReceivingInspectionProcessDomain (not in base class)
    isPivotGridUpdated: boolean = false;

    // Collection signals - Arrays used in ngFor/multi-select (valid per guidelines)
    riSetupListSignal = signal<RiSetup[]>([]);
    riTransactListSignal = signal<RiTransactDTO[]>([]);
    riCriteriaListSignal = signal<RICriteriaRecordDTO[]>([]);
    riSelectedCriteriaListSignal = signal<RICriteriaRecordDTO[]>([]);
    riPwadminListSignal = signal<RiPwadmin[]>([]);
    linkedNcListSignal = signal<ExtendedLinkedNcDTO[]>([]);

    constructor() {
        super();

        // Initialize base class properties to match signal defaults
        this.isScreenReadOnly = true;
        this.readOnlyRiRecord = false;
        this.lockedByOther = false;
        this.recordIsEdited = false;
        this.isIdentificationTabEdited = false;
        this.isResultsTabEdited = false;
        this.previewCriteriaLoaded = false;
        this.isRecordRefreshing = false;
        this.isPivotGridUpdated = false;

        // Intercept direct assignments to recordIsEdited so the signal recordIsEditedSignal stays in sync
        let _recordIsEdited = false;
        Object.defineProperty(this, 'recordIsEdited', {
            get: () => _recordIsEdited,
            set: (value: boolean) => {
                _recordIsEdited = value;
                this.recordIsEditedSignal.set(value);
            },
            enumerable: true,
            configurable: true
        });
    }

    // Setters to update both signal and base class property - keeps them in sync
    setIsScreenReadOnly(value: boolean): void {
        this.isScreenReadOnlySignal.set(value);
        this.isScreenReadOnly = value;
    }
    setReadOnlyRiRecord(value: boolean): void {
        this.readOnlyRiRecordSignal.set(value);
        this.readOnlyRiRecord = value;
    }
    setLockedByOther(value: boolean): void {
        this.lockedByOtherSignal.set(value);
        this.lockedByOther = value;
    }
    setRecordIsEdited(value: boolean): void {
        this.recordIsEditedSignal.set(value);
        this.recordIsEdited = value;
    }
    override setFlagChange(value): void {
        super.setFlagChange(value);
        this.recordIsEditedSignal.set(this.recordIsEdited);
    }
    setIsIdentificationTabEdited(value: boolean): void {
        this.isIdentificationTabEditedSignal.set(value);
        this.isIdentificationTabEdited = value;
    }
    setIsResultsTabEdited(value: boolean): void {
        this.isResultsTabEditedSignal.set(value);
        this.isResultsTabEdited = value;
    }
    setPreviewCriteriaLoaded(value: boolean): void {
        this.previewCriteriaLoadedSignal.set(value);
        this.previewCriteriaLoaded = value;
    }
    setIsRecordRefreshing(value: boolean): void {
        this.isRecordRefreshingSignal.set(value);
        this.isRecordRefreshing = value;
    }
    setIsPivotGridUpdated(value: boolean): void {
        this.isPivotGridUpdatedSignal.set(value);
        this.isPivotGridUpdated = value;
    }

    setRiSetupList(value: RiSetup[]): void { this.riSetupListSignal.set(value); }
    setRiTransactList(value: RiTransactDTO[]): void { this.riTransactListSignal.set(value); }
    setRiCriteriaList(value: RICriteriaRecordDTO[]): void { this.riCriteriaListSignal.set(value); }
    setRiSelectedCriteriaList(value: RICriteriaRecordDTO[]): void { this.riSelectedCriteriaListSignal.set(value); }
    setRiPwadminList(value: RiPwadmin[]): void { this.riPwadminListSignal.set(value); }
    setLinkedNcList(value: ExtendedLinkedNcDTO[]): void { this.linkedNcListSignal.set(value); }

    /**
     * Clear domain signal values - called when business unit changes or on initialization
     */
    clearDomain(): void {

        // Reset all signal flags to default values and sync with base class properties
        this.setIsScreenReadOnly(true);
        this.setReadOnlyRiRecord(false);
        this.setLockedByOther(false);
        this.setRecordIsEdited(false);
        this.setIsIdentificationTabEdited(false);
        this.setIsResultsTabEdited(false);
        this.setPreviewCriteriaLoaded(false);
        this.setIsRecordRefreshing(false);
        this.setIsPivotGridUpdated(false);

        // Clear all array signals
        this.riSetupListSignal.set([]);
        this.riTransactListSignal.set([]);
        this.riCriteriaListSignal.set([]);
        this.riSelectedCriteriaListSignal.set([]);
        this.riPwadminListSignal.set([]);
        this.linkedNcListSignal.set([]);
    }
}
