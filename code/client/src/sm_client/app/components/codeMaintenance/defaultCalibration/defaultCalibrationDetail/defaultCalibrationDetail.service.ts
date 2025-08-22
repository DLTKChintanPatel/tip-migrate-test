import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GtCalCriteriahstRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtCalCriteriahstRequestDTO.model";
import { DefaultListsForCriteriaRequestDTO } from "src/sm_client/app/common/dataservice/dto/defaultListsForCriteriaRequestDTO.model";
import { GetAQLListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAQLListRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { IpCommonCriteriaBaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/ipCommonCriteriaBaseRequestDTO.model";
import { GtCalCriteriaSpecificCalibrationRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtCalCriteriaSpecificCalibrationRequestDTO.model";
import { Observable } from "rxjs";
import { GtCalCriteriaSpecificCalibrationResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtCalCriteriaSpecificCalibrationResponseDTO.model";
import { MemoResponseDTO } from "src/sm_client/app/common/dataservice/dto/memoResponseDTO.model";

@Injectable({
    providedIn : 'root'
})
export class DefaultCalibrationDetailService {
    constructor(private angularDataService: AngularDataService) {};

    getDescriptionListsData(request: DefaultListsForCriteriaRequestDTO) {
        return this.angularDataService.getDescriptionListsData(request).pipe(
            map(response => response.body)
        );
    }

    getAqlSampleList(request: GetAQLListRequestDTO) {
        return this.angularDataService.getAqlSampleList(request).pipe(
            map(response => response.body)
        );
    }

    getMemoText(request: MemoRequestDTO): Observable<MemoResponseDTO> {
        return this.angularDataService.getMemo(request).pipe(
            map(response => response.body)
        );
    }

    getIpCommonCriteriaHistory(request: IpCommonCriteriaBaseRequestDTO) {
        return this.angularDataService.getIpCommonCriteriaHistory(request).pipe(
            map(response => response.body)
        );
    }

    getDefaultCalibrationList(request: GtCalCriteriaSpecificCalibrationRequestDTO): Observable<GtCalCriteriaSpecificCalibrationResponseDTO> {
        return this.angularDataService.getSpecificCalibrationList(request).pipe(
            map(response => response.body)
        );
    }
    
    getSpecificCalibrationHist(request: GtCalCriteriahstRequestDTO) {
        return this.angularDataService.getSpecificCalibrationHist(request).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns:TipGridColumn[] = [
            {
                alignment: 'center',
                dataField: 'critCode',
                caption:   lang['COMMON_CRITERIA_CODE']
            },
            {
                alignment: 'center',
                dataField: 'critDesc',
                caption:   lang['DESCRIPTION']
            },
            {
                alignment: 'center',
                dataField: 'skillLevel',
                caption:   lang['SKILL_LEVEL']
            },
            {
                alignment: 'center',
                dataField: 'classification',
                caption:   lang['CLASSIFICATION_CODE']
            },
            {
                alignment: 'center',
                dataField: 'firstarticle',
                caption:   lang['FIRST_ARTICLE']
            },
            {
                alignment: 'center',
                dataField: 'lotByLot',
                caption:   lang['STANDARD_LOT']
            },
            {
                alignment: 'center',
                dataField: 'engineering',
                caption:   lang['ENGINEERING']
            },
            {
                alignment: 'center',
                dataField: 'rework',
                caption:   lang['REWORK']
            },
            {
                alignment: 'center',
                dataField: 'aql',
                caption:   lang['AQL']
            },
            {
                alignment: 'center',
                dataField: 'quantity',
                caption:   lang['QUANTITY_OR_PERCENT']
            },
            {
                alignment: 'center',
                dataField: 'inspectionLevel',
                caption:   lang['INSPECTION_LEVEL']
            },
            {
                alignment: 'center',
                dataField: 'critRev',
                caption:   lang['REVISION']
            },
            {
                alignment: 'center',
                dataField: 'critDate',
                "dataType":  'date',
                caption:   lang['DATE_REVISED']
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption:   lang['REVISED_BY']
            },
            {
                alignment: 'center',
                dataField: 'measurementReq',
                caption:   lang['MEASUREMENT_REQURED']
            },
            {
                alignment: 'center',
                dataField: 'minimumDecimalPrecision',
                caption:   lang['MINIMUM_DECIMAL_PRECISION']
            },
            {
                alignment: 'center',
                dataField: 'specMin',
                caption:   lang['MINIMUM']
            },
            {
                alignment: 'center',
                dataField: 'specMax',
                caption:   lang['MAXIMUM']
            },
            {
                alignment: 'center',
                dataField: 'target',
                caption:   lang['TARGET']
            },
            {
                alignment: 'center',
                dataField: 'negativeTolerance',
                caption:   lang['NEGATIVE_TOLERANCE']
            },
            {
                alignment: 'center',
                dataField: 'bilateralTolerance',
                caption:   lang['BILETERAL_TOLERANCE']
            },
            {
                alignment: 'center',
                dataField: 'positiveTolerance',
                caption:   lang['POSITIVE_TOLERANCE']
            },
            {
                alignment: 'center',
                dataField: 'toleranceType',
                caption:   lang['TOLERANCE_CONTROL']
            },
            {
                alignment: 'center',
                dataField: 'measurementType',
                caption:   lang['METHOD']
            },
            {
                alignment: 'center',
                dataField: 'units2',
                caption:   lang['UNIT_OF_MEASURE']
            },
            {
                alignment: 'center',
                dataField: 'gdtPrimary',
                caption:   lang['GDT']
            },
            {
                alignment: 'center',
                dataField: 'gdtDescription',
                caption:   lang['GDT_DESC']
            },
            {
                alignment: 'center',
                dataField: 'spcCritSn',
                caption:   lang['SPC_CRITERIA_SN']
            },
            {
                alignment: 'center',
                dataField: 'defectLocation',
                caption:   lang['DEFECT_LOCATION']
            },
            {
                alignment: 'center',
                dataField: 'referenceLocation',
                caption:   lang['REFERENCE_LOCATION']
            },
            {
                alignment: 'center',
                dataField: 'critStatus',
                caption:   lang['CRITERIA_STATUS']
            },
            {
                alignment: 'center',
                dataField: 'approvedBy',
                caption:   lang['APPROVED_BY']
            },
            {
                alignment: 'center',
                dataField: 'dateApproved',
                "dataType":  "date",
                caption:   lang['DATE_APPROVED']
            },
            {
                alignment: 'center',
                dataField: 'completedBy',
                caption:   lang['COMPLETED_BY']
            },
            {
                alignment: 'center',
                dataField: 'dateCompleted',
                "dataType":  "date",
                caption:   lang['DATE_COMPLETED']
            },
            {
                alignment: 'center',
                dataField: 'numberRowsPerPiece',
                caption:   lang['NUMBER_OF_ROWS_PER_PIECE']
            },
            {
                alignment: 'center',
                dataField: 'toolNumbersRequired',
                caption:   lang['REQUIRE_TOOL_NUMBER_ENTRY']
            },
            {
                alignment: 'center',
                dataField: 'minimumNumberToolsRequired',
                caption:   lang['MINIMUM_NUM_OF_TOOL_REQUIRED']
            },
            {
                alignment: 'center',
                dataField: 'requireRevision',
                caption:   lang['REVISION_REQUIRED']
            },
            {
                alignment: 'center',
                dataField: 'isReviewTextRevised',
                caption:   lang['REVISION_APPR_COMMENT_REVISED']
            },
            {
                alignment: 'center',
                dataField: 'prvntIfPriorCritIncmp',
                caption:   lang['PREVENT_PROCESSING_PRIOR_CRIT_CODE_INCOMP']
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }
}