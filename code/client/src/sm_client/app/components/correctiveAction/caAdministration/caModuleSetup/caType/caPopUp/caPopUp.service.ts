// LINT_TAG 7D2CFFAB7C44DA7F66957C101D21DC5BFCF2474649BD8EAEEAE38175696053C1
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { GDllFormsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gDllFormsRequestDTO.model';
import { TIP_POPUP_IDS } from 'src/sm_client/app/components/common/enums-angular';
import { BaseDTO } from 'src/sm_client/app/common/dataservice/dto/baseDTO.model';
import { Observable } from 'rxjs';
import { PopupSetupResponseDTO } from 'src/sm_client/app/common/dataservice/dto/popupSetupResponseDTO.model';
@Injectable({
    providedIn: 'root',
})

export class CaTypeCaPopUpService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getPopupListData(params: GDllFormsRequestDTO) {
        return this.angularDataService.getPopupListData(params).pipe(map(response => response.body));
    }

    getCaPopupIds() {
        return [
            TIP_POPUP_IDS.CA_GENERIC_POPUP_2,
            TIP_POPUP_IDS.CA_6M_POPUP,
            TIP_POPUP_IDS.SUPPLIER_RECOVERY_POPUP,
            TIP_POPUP_IDS.FIVE_WHY_POPUP,
            TIP_POPUP_IDS.CA_CONCLUSION_POPUP,
            TIP_POPUP_IDS.CA_DISCREPANCY_POPUP_1,
            TIP_POPUP_IDS.CA_MARINE_LOCATION_POPUP,
            TIP_POPUP_IDS.CA_ENVIRONMENTAL_POPUP,
        ];
    }

    getPopupCodeSetupData(params: BaseDTO): Observable<PopupSetupResponseDTO> {
        return this.angularDataService.getPopupCodeSetupData(params).pipe(map(response => response.body));
    }
}
