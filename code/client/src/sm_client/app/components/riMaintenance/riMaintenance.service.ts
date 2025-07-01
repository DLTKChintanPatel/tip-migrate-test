// LINT_TAG C2BE7A35418590065BD9FA75826DB914246DD368863DD538077106B4561D1053
'use strict';

import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../common/dataservice/angularDataService.service";
import { CustomElementGetRequestDTO } from "../../common/dataservice/dto/customElementGetRequestDTO.model";
import { ItemMasterRequestDTO } from "../../common/dataservice/dto/itemMasterRequestDTO.model";
import { MemoRequestDTO } from "../../common/dataservice/dto/memoRequestDTO.model";
import { RiCustomDataGetRequestDTO } from "../../common/dataservice/dto/riCustomDataGetRequestDTO.model";
import { RiCustomDataGetResponseDTO } from "../../common/dataservice/dto/riCustomDataGetResponseDTO.model";
import { RiCustomDataSaveRequestDTO } from "../../common/dataservice/dto/riCustomDataSaveRequestDTO.model";
import { pwAdminRequestDTO } from "../../common/dataservice/dto/pwAdminRequestDTO.model";
import { RICriteriaAuxRequestDTO } from "../../common/dataservice/dto/rICriteriaAuxRequestDTO.model";
import { RICriteriaRequestDTO } from "../../common/dataservice/dto/rICriteriaRequestDTO.model";
import { RIFirstArticleRequestDTO } from "../../common/dataservice/dto/rIFirstArticleRequestDTO.model";
import { RIIdentificationRecordDTO } from "../../common/dataservice/dto/rIIdentificationRecordDTO.model";
import { RIIdentificationRequestDTO } from "../../common/dataservice/dto/rIIdentificationRequestDTO.model";
import { RiRecordDeleteRequestDTO } from "../../common/dataservice/dto/riRecordDeleteRequestDTO.model";
import { RiResultSaveRequestDTO } from "../../common/dataservice/dto/riResultSaveRequestDTO.model";
import { RITransactListRequestDTO } from "../../common/dataservice/dto/rITransactListRequestDTO.model";
import { SiCreateBeginRequestDTO } from "../../common/dataservice/dto/siCreateBeginRequestDTO.model";
import { TipGridColumn } from "../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
  })
export class ReceivingMaintenanceService {
    constructor(public angularDataService: AngularDataService) {}

    updateRiIdentificationRecord(params: RIIdentificationRecordDTO) {
       return this.angularDataService.updateRiIdentificationRecord(params).pipe(map(response => response.body));
    }

    createRiIdentificationRecord(params: RIIdentificationRecordDTO) {
        return this.angularDataService.createRiIdentificationRecord(params).pipe(map(response => response.body));
    }

    saveRITransactList(params: RITransactListRequestDTO) {
        return this.angularDataService.saveRITransactList(params).pipe(map(response => response.body));
    }

    getRiCriteriaList(params: RICriteriaRequestDTO) {
        return this.angularDataService.getRiCriteriaList(params).pipe(map(response => response.body));
    }

    getMemoText(params: MemoRequestDTO) {
       return this.angularDataService.getMemo(params).pipe(map(response => response.body));
    }

    getRIIdent(params: RIIdentificationRequestDTO) {
        return this.angularDataService.getRIIdent(params).pipe(map(response => response.body));
    }

    deleteOrReactivateRiRecord(params: RiRecordDeleteRequestDTO) {
        return this.angularDataService.deleteOrReactivateRiRecord(params).pipe(map(response => response.body));
    }

    riGetRiFirstArticle(params: RICriteriaAuxRequestDTO) {
        return this.angularDataService.riGetRiFirstArticle(params).pipe(map(response => response.body));
    }

    riSaveRiFirstArticle(params: RIFirstArticleRequestDTO) {
        return this.angularDataService.riSaveRiFirstArticle(params).pipe(map(response => response.body));
    }

    saveRiResult(params: RiResultSaveRequestDTO) {
        return this.angularDataService.saveRiResult(params).pipe(map(response => response.body));
    }

    riGetPurchasingDetail(params: RICriteriaAuxRequestDTO) {
        return this.angularDataService.riGetPurchasingDetail(params).pipe(map(response => response.body));
    }

    riReverseRiRecord(params: RIIdentificationRequestDTO) {
        return this.angularDataService.riReverseRiRecord(params).pipe(map(response => response.body));
    }

    getSIConfig(params: SiCreateBeginRequestDTO) {
        return this.angularDataService.getSIConfig(params).pipe(map(response => response.body));
    }

    getSiPwAdmin(params: pwAdminRequestDTO) {
        return this.angularDataService.getSiPwAdmin(params).pipe(map(response => response.body));
    }

   

    getPurchasingDetailsColumns(lang: Map<string, string>,) {
        let columns: TipGridColumn[] = [
        {    
            "alignment": 'center',
            "dataField": 'clauseCode',
            "caption":   lang['CLAUSE_ID']
        },
        {
            "alignment": 'center',
            "dataField": 'clauseDesc',
            "caption":   lang['DESCRIPTION']
        },
        ];
        return columns;
    }

    getModifyKeyDataColumns(lang:  Map<string, string>) {
        let columns: TipGridColumn[] =[ 
        {
            "alignment":    "center",
            "dataField":    "beginningSn",
            "caption":      lang['SERIAL_NUMBER'],
            "allowEditing": true
        },
        {
            "alignment":     "center",
            "dataField":     "dateCode",
            "caption":       lang['DATE_CODE'],
            "allowEditing":  true,
            "customizeText":  (cell) => {
                return cell.valueText.toUpperCase();
            }
        },
        {
            "alignment":     "center",
            "dataField":     "lotCode",
            "caption":       lang['LOT_CODE'],
            "allowEditing":  true,
            "customizeText":  (cell) => {
                return cell.valueText.toUpperCase();
            }
        },
        {
            "alignment":     "center",
            "dataField":     "heatCode",
            "caption":       lang['HEAT_CODE'],
            "allowEditing":  true,
            "customizeText":  (cell) => {
                return cell.valueText.toUpperCase();
            }
        },
        {
            "alignment":    "center",
            "dataField":    "manufacturer",
            "caption":      lang['MANUFACTURER'],
            "allowEditing": true
        },
        {
            "alignment":    "center",
            "dataField":    "manufacturerDesc",
            "caption":      lang['MANUFACTURER_DESCRIPTION'],
            "allowEditing": false
        },
        ];
    return columns
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params).pipe(map(response => response.body));
    }

    getSavedCustomElementDataForRi(params: RiCustomDataGetRequestDTO): Observable<RiCustomDataGetResponseDTO> {
        return this.angularDataService.getSavedCustomElementDataForRi(params).pipe(map(response => response.body));
    }

    saveCustomElementDataForRi(params: RiCustomDataSaveRequestDTO) {
        return this.angularDataService.saveCustomElementDataForRi(params).pipe(map(response => response.body));
    }

    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(map(response => response.body));
    }

}

