// LINT_TAG EFD2D909E0271969A78308915E534FD5892C64C4892B13003EACAD6C9FB256F
'use strict';

import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CriteriaDetailDropDownInfoResponseDTO } from "src/sm_client/app/common/dataservice/dto/criteriaDetailDropDownInfoResponseDTO.model";
import { DefaultListsForCriteriaRequestDTO } from "src/sm_client/app/common/dataservice/dto/defaultListsForCriteriaRequestDTO.model";
import { GetAQLListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAQLListRequestDTO.model";
import { GetAQLListResponseDTO } from "src/sm_client/app/common/dataservice/dto/getAQLListResponseDTO.model";
import { GtCalCriteriahstRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtCalCriteriahstRequestDTO.model";
import { GtCalCriteriahstResponseListDTO } from "src/sm_client/app/common/dataservice/dto/gtCalCriteriahstResponseListDTO.model";
import { GtCriteriaReqToolListRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtCriteriaReqToolListRequestDTO.model";
import { GtCriteriaReqToolListResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtCriteriaReqToolListResponseDTO.model";
import { IpCriteriaDetailDropDownInfoResponseDTO } from "src/sm_client/app/common/dataservice/dto/ipCriteriaDetailDropDownInfoResponseDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { MemoResponseDTO } from "src/sm_client/app/common/dataservice/dto/memoResponseDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class SpecificCalibrationDetailService {
    constructor ( private angularDataService: AngularDataService ) {

    }

    getIpCommCritDescriptionListsData(): Observable<CriteriaDetailDropDownInfoResponseDTO> {
        return this.angularDataService.getIpCommCritDescriptionListsData()
            .pipe(map(response => response.body));
    }

    getMemoHistText(request: MemoRequestDTO): Observable<MemoResponseDTO> {
        return this.angularDataService.getMemoHistText(request)
            .pipe(map(response => response.body));
    }

    getDescriptionListsData(request: DefaultListsForCriteriaRequestDTO): Observable<IpCriteriaDetailDropDownInfoResponseDTO> {
        return this.angularDataService.getDescriptionListsData(request)
            .pipe(map(response => response.body));
    }

    getAqlSampleList(request: GetAQLListRequestDTO): Observable<GetAQLListResponseDTO> {
        return this.angularDataService.getAqlSampleList(request)
            .pipe(map(response => response.body));
    }

    getMemoText(request: MemoRequestDTO): Observable<MemoResponseDTO> {
        return this.angularDataService.getMemo(request)
            .pipe(map(response => response.body));
    }

    getSpecificCalibrationHist(request: GtCalCriteriahstRequestDTO): Observable<GtCalCriteriahstResponseListDTO> {
        return this.angularDataService.getSpecificCalibrationHist(request)
            .pipe(map(response => response.body));
    }

    getRequiredToolsGridList(params: GtCriteriaReqToolListRequestDTO): Observable<GtCriteriaReqToolListResponseDTO> {
        return this.angularDataService.getGtCriteriaReqToolList(params)
            .pipe(map(response => response.body));
    }

    getrequiredToolsGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'assetName',
                "caption":   lang['ASSET_NUMBER_ASSET_FAMILY'],
                "editCellTemplate": 'assetNameFieldTemplate',
            },
            {
                "alignment":    'center',
                "dataField":    'assetType',
                "allowEditing": false,
                "caption":      lang['ASSET_TYPE']
            }
        ];
        return columns;
    }

    getListGridColumns ( lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang['ASSET_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang['SPECIFIC_CRIT_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang['REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'critCodeOrder',
                "caption":   lang['DISPLAY_ORDER']
            },
            {
                "alignment": 'center',
                "dataField": 'measurementReq',
                "caption":   lang['MEASUREMENT_REQURED']
            },
            {
                "alignment": 'center',
                "dataField": 'critDate',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED']
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },

            {
                "alignment": 'center',
                "dataField": 'minimumDecimalPrecision',
                "caption":   lang['MINIMUM_DECIMAL_PRECISION']
            },
            {
                "alignment": 'center',
                "dataField": 'specMin',
                "caption":   lang['MINIMUM']
            },
            {
                "alignment": 'center',
                "dataField": 'specMax',
                "caption":   lang['MAXIMUM']
            },
            {
                "alignment": 'center',
                "dataField": 'target',
                "caption":   lang['TARGET']
            },
            {
                "alignment": 'center',
                "dataField": 'negativeTolerance',
                "caption":   lang['NEGATIVE_TOLERANCE']
            },
            {
                "alignment": 'center',
                "dataField": 'bilateralTolerance',
                "caption":   lang['BILETERAL_TOLERANCE']
            },
            {
                "alignment": 'center',
                "dataField": 'positiveTolerance',
                "caption":   lang['POSITIVE_TOLERANCE']
            },
            {
                "alignment": 'center',
                "dataField": 'measurementType',
                "caption":   lang['ATTRIBUTE_VARIABLE']
            },
            {
                "alignment": 'center',
                "dataField": 'units2',
                "caption":   lang['UNIT_OF_MEASURE']
            },
            {
                "alignment": 'center',
                "dataField": 'classification',
                "caption":   lang['CLASSIFICATION_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'passFailRequired',
                "caption":   lang['PASS_OR_FAIL_REQUIRED']
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang['SKILL_LEVEL']
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceType',
                "caption":   lang['TOLERANCE_CONTROL']
            },
            {
                "alignment": 'center',
                "dataField": 'preloadQtyType',
                "caption":   lang['PRELOAD_DATA_CAPTURE_GRID']
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumbersRequired',
                "caption":   lang['REQUIRE_TOOL_NUMBER_ENTRY']
            },
            {
                "alignment": 'center',
                "dataField": 'minimumNumberToolsRequired',
                "caption":   lang['MINIMUM_NUM_OF_TOOL_REQUIRED']
            },
            {
                "alignment": 'center',
                "dataField": 'showMeasurementLimits',
                "caption":   lang['SHOW_MEASUREMENT_LIMITS']
            },
            {
                "alignment": 'center',
                "dataField": 'gdtPrimary',
                "caption":   lang['GDT']
            },
            {
                "alignment": 'center',
                "dataField": 'gdtDescription',
                "caption":   lang['GDT_DESC']
            }
        ];
        return columns;
    }
}
