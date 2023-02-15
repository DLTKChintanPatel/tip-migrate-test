'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { Observable } from 'rxjs';
import { DefaultListsForCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defaultListsForCriteriaRequestDTO.model';
import { GetAQLListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getAQLListRequestDTO.model';
import { GetAQLListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/getAQLListResponseDTO.model';
import { GetIpCommonCriteriaHistAuditTrailResponseDTO } from 'src/sm_client/app/common/dataservice/dto/getIpCommonCriteriaHistAuditTrailResponseDTO.model';
import { IpCommonCriteriaBaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipCommonCriteriaBaseRequestDTO.model';
import { IpCriteriaDetailDropDownInfoResponseDTO } from 'src/sm_client/app/common/dataservice/dto/ipCriteriaDetailDropDownInfoResponseDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { MemoResponseDTO } from 'src/sm_client/app/common/dataservice/dto/memoResponseDTO.model';
import { GtCommCritHistRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommCritHistRequestDTO.model';
import { GtCommCritHistResponseListDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommCritHistResponseListDTO.model';
import { ClassCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/classCodeListRequestDTO.model';
import { ClassCodeListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/classCodeListResponseDTO.model';
import { GtCriteriaReqToolListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCriteriaReqToolListRequestDTO.model';
import { GtCriteriaReqToolListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtCriteriaReqToolListResponseDTO.model';

@Injectable({
    providedIn: 'root',
})
export class CommonCalibrationDetailService {

    constructor (public angularDataService: AngularDataService) {
    }

    getAqlSampleList(params: GetAQLListRequestDTO): Observable<GetAQLListResponseDTO> {
        return this.angularDataService.getAqlSampleList(params).pipe(map(response => response.body));
    }

    getMemoText(params: MemoRequestDTO): Observable<MemoResponseDTO> {
        return this.angularDataService.getMemoText(params).pipe(map(response => response.body));
    }

    getMemoHistText(params: MemoRequestDTO): Observable<MemoResponseDTO> {
        return this.angularDataService.getMemoHistText(params).pipe(map(response => response.body));
    }

    getIpCommonCriteriaHistory(params: IpCommonCriteriaBaseRequestDTO): Observable<GetIpCommonCriteriaHistAuditTrailResponseDTO> {
        return this.angularDataService.getIpCommonCriteriaHistory(params).pipe(map(response => response.body));
    }

    getCommonCalibrationHist(params: GtCommCritHistRequestDTO): Observable<GtCommCritHistResponseListDTO> {
        return this.angularDataService.getCommonCalibrationHist(params).pipe(map(response => response.body));
    }

    getRequiredToolsGridList(params: GtCriteriaReqToolListRequestDTO): Observable<GtCriteriaReqToolListResponseDTO> {
        return this.angularDataService.getGtCriteriaReqToolList(params).pipe(map(response => response.body));
    }

    getrequiredToolsGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":        'center',
                "dataField":        'assetName',
                "caption":          lang['ASSET_NUMBER_ASSET_FAMILY'],
                "editCellTemplate": "assetNameEditTemplate",
            },
            {
                "alignment":    'center',
                "dataField":    'assetType',
                "caption":      lang['ASSET_TYPE'],
                "allowEditing": false
            }
        ];
        return columns;
    }

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang['COMMON_CRITERIA_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang['SKILL_LEVEL']
            },
            {
                "alignment": 'center',
                "dataField": 'classification',
                "caption":   lang['CLASSIFICATION_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'firstarticle',
                "caption":   lang['FIRST_ARTICLE']
            },
            {
                "alignment": 'center',
                "dataField": 'lotByLot',
                "caption":   lang['STANDARD_LOT']
            },
            {
                "alignment": 'center',
                "dataField": 'engineering',
                "caption":   lang['ENGINEERING']
            },
            {
                "alignment": 'center',
                "dataField": 'rework',
                "caption":   lang['REWORK']
            },
            {
                "alignment": 'center',
                "dataField": 'aql',
                "caption":   lang['AQL']
            },
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang['QUANTITY_OR_PERCENT']
            },
            {
                "alignment": 'center',
                "dataField": 'inspectionLevel',
                "caption":   lang['INSPECTION_LEVEL']
            },
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang['REVISION']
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
                "dataField": 'measurementReq',
                "caption":   lang['MEASUREMENT_REQURED']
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
                "dataField": 'toleranceType',
                "caption":   lang['TOLERANCE_CONTROL']
            },
            {
                "alignment": 'center',
                "dataField": 'measurementType',
                "caption":   lang['METHOD']
            },
            {
                "alignment": 'center',
                "dataField": 'units2',
                "caption":   lang['UNIT_OF_MEASURE']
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
            },
            {
                "alignment": 'center',
                "dataField": 'spcCritSn',
                "caption":   lang['SPC_CRITERIA_SN']
            },
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang['DEFECT_LOCATION']
            },
            {
                "alignment": 'center',
                "dataField": 'referenceLocation',
                "caption":   lang['REFERENCE_LOCATION']
            },
            {
                "alignment": 'center',
                "dataField": 'critStatus',
                "caption":   lang['CRITERIA_STATUS']
            },
            {
                "alignment": 'center',
                "dataField": 'approvedBy',
                "caption":   lang['APPROVED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType":  "date",
                "caption":   lang['DATE_APPROVED']
            },
            {
                "alignment": 'center',
                "dataField": 'completedBy',
                "caption":   lang['COMPLETED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  "date",
                "caption":   lang['DATE_COMPLETED']
            },
            {
                "alignment": 'center',
                "dataField": 'numberRowsPerPiece',
                "caption":   lang['NUMBER_OF_ROWS_PER_PIECE']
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
                "dataField": 'requireRevision',
                "caption":   lang['REVISION_REQUIRED']
            },
            {
                "alignment": 'center',
                "dataField": 'isReviewTextRevised',
                "caption":   lang['REVISION_APPR_COMMENT_REVISED']
            },
            {
                "alignment": 'center',
                "dataField": 'prvntIfPriorCritIncmp',
                "caption":   lang['PREVENT_PROCESSING_PRIOR_CRIT_CODE_INCOMP']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }
}