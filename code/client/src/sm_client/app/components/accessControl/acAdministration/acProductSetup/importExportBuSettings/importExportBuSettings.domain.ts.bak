import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { ExportBuSettingsRequestDTO } from "src/sm_client/app/common/dataservice/dto/exportBuSettingsRequestDTO.model";
import { TipQaUiElement } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type ImportExportBuSettingsDomainEventTypes = 'UPDATE_LANG'
;

export type BuSettingsTipQaUiElement = 
    TipQaUiElement &
    {
        typeName?: string;
        allSelectEvent?: any;
        typeCheckBox?: string;
    }
;

export type isModuleEnabledType =
    {
        AM?: boolean;
        APQ?: boolean;
        CA?: boolean;
        CH?: boolean;
        DM?: boolean;
        FME?: boolean;
        GT?: boolean;
        IP?: boolean;
        NC?: boolean;
        RI?: boolean;
        RSK?: boolean;
        SM?: boolean;
        SN?: boolean;
        SPC?: boolean;
        TM?: boolean;
        TCM?: boolean;
    }
;

export type ExportBuSettingsRequestDTOExt = 
    ExportBuSettingsRequestDTO &
    {
        amTypeCheckBox?: string;
        apqTypeCheckBox?: string;
        caTypeCheckBox?: string;
        chTypeCheckBox?: string;
        dmTypeCheckBox?: string;
        gtTypeCheckBox?: string;
        ipTypeCheckBox?: string;
        ncTypeCheckBox?: string;
        fmeTypeCheckBox?: string;
        rskTypeCheckBox?: string;
        srCategoryCheckBox?: string;
        selectedAmTypes?: string[];
        selectedApqTypes?: string[];
        selectedCaTypes?: string[];
        selectedChTypes?: string[];
        selectedDmTypes?: string[];
        selectedGtTypes?: string[];
        selectedIpTypes?: string[];
        selectedNcTypes?: string[];
        selectedFmeTypes?: string[];
        selectedRskTypes?: string[];
        selectedSrCategories?: string[];
    }
;

export type ModuleTypeValidationMap = 
    {
        moduleCheckboxName?: string;
        typeSelectionListName?: string;
        errorMsgEntry?: string
    }

export interface stringToString {
    [index: string]: string;
}

const AP = new WeakMap();

@Injectable({
    providedIn: 'root',
})

export class ImportExportBuSettingsDomain extends EventQueueService<ImportExportBuSettingsDomainEventTypes, any> implements DomainInterface {
    businessUnit: string;

    constructor() {
        super();
        this.clear();
    }

    clear () {
        AP.set( this, {} );
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
    }

    shouldClear(userData: any): boolean {
        return !userData || !this.businessUnit || this.businessUnit !== userData.businessUnit;
    }
}
