// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { CustomElementCreateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementCreateRequestDTO.model';
import { CustomElementDeleteReactivateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDeleteReactivateRequestDTO.model';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';
import { CustomElementGetByPkDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetByPkDTO.model';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import { FindCustomElementsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findCustomElementsRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class DataSegmentService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getCustomElementByPk(params: CustomElementGetByPkDTO) {
        return this.angularDataService.getCustomElementByPk(params).pipe(
            map(result => result.body)
        );
    }

    createOrUpdateCustomElement(params: CustomElementCreateRequestDTO) {
        return this.angularDataService.createOrUpdateCustomElement(params).pipe(
            map(result => result.body)
        );
    }

    deleteCustomElement(params: CustomElementDeleteReactivateRequestDTO) {
        return this.angularDataService.deleteCustomElement(params).pipe(
            map(result => result.body)
        );
    }

    reactivateCustomElement(params: CustomElementDeleteReactivateRequestDTO) {
        return this.angularDataService.reactivateCustomElement(params).pipe(
            map(result => result.body)
        );
    }

    getSegmentTypeList(lang: Map<string, string>, fromEngr?: boolean) {
        let elementTypes = fromEngr === true ? [
            { "id": 'checkbox', "name": lang['CHECK_BOX'] },
            { "id": 'date', "name": lang['DATE'] },
            { "id": 'input', "name": lang['TEXT_FIELD'] },
            { "id": 'number', "name": lang['NUMERIC_FIELD'] },
            { "id": 'dropdown', "name": lang['DROPDOWN_SELECT'] }
        ] : [
            { "id": 'checkbox', "name": lang['CHECK_BOX'] },
            { "id": 'date', "name": lang['DATE'] },
            { "id": 'datetimewithstamp', "name": lang['DATE_AND_TIME'] },
            { "id": 'input', "name": lang['TEXT_FIELD'] },
            { "id": 'number', "name": lang['NUMERIC_FIELD'] },
            { "id": 'textarea', "name": lang['TEXT_BOX'] },
            { "id": 'attachmentbarWithTextarea', "name": lang['TEXT_BOX_WITH_ATTACHMENT'] },
            { "id": 'dropdown', "name": lang['DROPDOWN_SELECT'] },
            { "id": 'timeControlled', "name": lang['TIME_CONTROLLED'] },
            { "id": 'sectionHeader', "name": lang['SECTION_HEADER'] },
            { "id": 'radiogroup', "name": lang['RADIO_SELECT'] },
            { "id": 'timeLapseEvent', "name": lang['TIME_LAPSE_EVENT'] },
            { "id": 'spcDataEntry', "name": lang['SPC_DATA_ENTRY'] },
            { "id": 'customDataCalculation', "name": lang['CUSTOM_DATA_CALCULATION'] },
            { "id": 'recordAsset', "name": lang['RECORD_ASSET_NUMBER_FAMILY'] },
            { "id": 'receiverInterface', "name": lang['RECEIVER_INTERFACE'] }
        ];
        elementTypes.sort((a, b) => a.name.localeCompare(b.name));
        return elementTypes;
    }

    getPieceSegmentTypeList(lang: Map<string, string>) {
        let elementTypes = [
            { "id": 'checkbox', "name": lang['CHECK_BOX'] },
            { "id": 'date', "name": lang['DATE'] },
            { "id": 'datetimewithstamp', "name": lang['DATE_AND_TIME'] },
            { "id": 'input', "name": lang['TEXT_FIELD'] },
            { "id": 'number', "name": lang['NUMERIC_FIELD'] },
            { "id": 'dropdown', "name": lang['DROPDOWN_SELECT'] }
        ];
        elementTypes.sort((a, b) => a.name.localeCompare(b.name));
        return elementTypes;
    }

    // changing elementType from datetime to datetimewithstamp to use tipqaui to enable stamp functionality
    updateElementType(customElements: CustomElementDTO[]) {
        customElements.forEach(element => {
            if (element.elementType == 'datetime') {
                element.elementType = 'datetimewithstamp';
            }
        });
    }

    findCustomElement(params: FindCustomElementsRequestDTO) {
        return this.angularDataService.findCustomElement(params); // pipe has already been used in the dataservice
    }

    findCustomElementsPagination(params: FindCustomElementsRequestDTO) {
        return this.angularDataService.findCustomElementsPagination(params); // pipe has already been used in the dataservice
    }
}
