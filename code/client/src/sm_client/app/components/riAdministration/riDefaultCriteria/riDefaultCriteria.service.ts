// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { BusinessUnitOnlyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import { GetAQLListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getAQLListRequestDTO.model';
import { GetDefaultCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getDefaultCritRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { RiSpecificCriteriaHistoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riSpecificCriteriaHistoryRequestDTO.model';
import { RiUpdateDefaultCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riUpdateDefaultCritRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class RiDefaultCriteriaService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getCommCritDescriptionListsData() {
        return this.angularDataService.getCommCritDescriptionListsData().pipe(
            map(response => response.body)
        );
    }

    getAqlSampleList(params: GetAQLListRequestDTO) {
        return this.angularDataService.getAqlSampleList(params).pipe(
            map(response => response.body)
        );
    }

    getRiSpecificCriteriaHistory(params: RiSpecificCriteriaHistoryRequestDTO) {
        return this.angularDataService.getRiSpecificCriteriaHistory(params).pipe(
            map(response => response.body)
      );
    }

    getRiDefaultCriteria(params: GetDefaultCritRequestDTO) {
        return this.angularDataService.getRiDefaultCriteria(params).pipe(
            map(response => response.body)
        );
    }

    updateRiDefaultCriteriaRecord(params: RiUpdateDefaultCritRequestDTO) {
        return this.angularDataService.updateRiDefaultCriteriaRecord(params).pipe(
            map(response => response.body)
        );
    }

    getRiSetup(params: BusinessUnitOnlyRequestDTO) {
        return this.angularDataService.getRiSetup(params).pipe(
            map(response => response.body)
        );
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemoText(params).pipe(map(result => result.body));
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : TipGridColumn[] = [
        {
            "alignment": 'center',
            "dataField": 'critRev',
            "caption":   lang["CRITERIA_REVISION"]
        },
        {
            "alignment": 'center',
            "dataField": 'operationCode',
            "caption":   lang["OPERATION_CODE"]
        },
        {
            "alignment": 'center',
            "dataField": 'skillLevel',
            "caption":   lang["SKILL_LEVEL"]
        },
        {
            "alignment": 'center',
            "dataField": 'referenceLocation',
            "caption":   lang["REFERENCE_LOCATION"]
        },
        {
            "alignment": 'center',
            "dataField": 'completedBy',
            "caption":   lang["COMPLETED_BY"]
        },
        {
            "alignment": 'center',
            "dataField": 'dateApproved',
            "dataType":  "date",
            "caption":   lang["DATE_APPROVED"]
        },
        {
            "alignment": 'center',
            "dataField": 'dateCompleted',
            "dataType":  "date",
            "caption":   lang["DATE_COMPLETED"]
        },
        {
            "alignment": 'center',
            "dataField": 'stepOrder',
            "caption":   lang["STEP_ORDER"]
        },
        {
            "alignment": 'center',
            "dataField": 'approvedBy',
            "caption":   lang["APPROVED_BY"]
        },
        {
            "alignment": 'center',
            "dataField": 'defectLocation',
            "caption":   lang["DEFECT_LOCATION"]
        },
        {
            "alignment": 'center',
            "dataField": 'processCode',
            "caption":   lang["PROCESS_CODE"]
        },
        {
            "alignment": 'center',
            "dataField": 'customer',
            "caption":   lang["CUSTOMER"]
        },
        {
            "alignment": 'center',
            "dataField": 'partRevision',
            "caption":   lang["PART_REVISION"]
        },
        {
            "alignment": 'center',
            "dataField": 'subStepOrder',
            "caption":   lang["SUB_STEP_ORDER"],
            "visible":   false,
        },
        {
            "alignment": 'center',
            "dataField": 'partNumber',
            "caption":   lang["PART_NUMBER"],
            "visible":   false,
        },
        {
            "alignment": 'center',
            "dataField": 'critCode',
            "caption":   lang["CRITERIA_CODE"],
            "visible":   false,
        },
        {
            "alignment": 'center',
            "dataField": 'critDesc',
            "caption":   lang["CRITERIA_DESC"],
            "visible":   false,
        },
        {
            "alignment": 'center',
            "dataField": 'aql',
            "caption":   lang["AQL"],
            "visible":   false,
        },
        {
            "alignment": 'center',
            "dataField": 'measurementReq',
            "caption":   lang["MEASUREMENT_REQURED"],
            "visible":   false,
        },
        {
            "alignment": 'center',
            "dataField": 'critDate',
            "dataType":  'date',
            "caption":   lang["DATE_REVISED"],
            "visible":   false,
        },
        {
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang["REVISED_BY"]
        },
        {
            "alignment": 'center',
            "dataField": 'minimumDecimalPrecision',
            "caption":   lang["MINIMUM_DECIMAL_PRECISION"]
        },
        {
            "alignment": 'center',
            "dataField": 'specMin',
            "caption":   lang["MINIMUM"]
        },
        {
            "alignment": 'center',
            "dataField": 'specMax',
            "caption":   lang["MAXIMUM"]
        },
        {
            "alignment": 'center',
            "dataField": 'target',
            "caption":   lang["TARGET"]
        },
        {
            "alignment": 'center',
            "dataField": 'negativeTolerance',
            "caption":   lang["NEGATIVE_TOLERANCE"]
        },
        {
            "alignment": 'center',
            "dataField": 'positiveTolerance',
            "caption":   lang["POSITIVE_TOLERANCE"]
        },
        {
            "alignment": 'center',
            "dataField": 'bilateralTolerance',
            "caption":   lang["BILETERAL_TOLERANCE"]
        },
        {
            "alignment": 'center',
            "dataField": 'firstarticle',
            "caption":   lang["FIRST_ARTICLE"]
        },
        {
            "alignment": 'center',
            "dataField": 'lotByLot',
            "caption":   lang["STANDARD_LOT"]
        },
        {
            "alignment": 'center',
            "dataField": 'rework',
            "caption":   lang["REWORK"]
        },
        {
            "alignment": 'center',
            "dataField": 'engineering',
            "caption":   lang["ENGINEERING"]
        },
        {
            "alignment": 'center',
            "dataField": 'classification',
            "caption":   lang["CLASSIFICATION_CODE"]
        },
        {
            "alignment": 'center',
            "dataField": 'inspectionLevel',
            "caption":   lang["INSPECTION_LEVEL"]
        },
        {
            "alignment": 'center',
            "dataField": 'displayOrder',
            "caption":   lang["DISPLAY_ORDER"]
        },
        {
            "alignment": 'center',
            "dataField": 'critSn',
            "caption":   lang["SEQUENCE_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'spcCritSn',
            "caption":   lang["SPC_CRITERIA_SN"]
        },
        {
            "alignment": 'center',
            "dataField": 'periodType',
            "caption":   lang["SCHEDULE_TYPE"]
        },
        {
            "alignment": 'center',
            "dataField": 'frequencyType',
            "caption":   lang["FREQUENCY_TYPE"]
        },
        {
            "alignment": 'center',
            "dataField": 'frequency',
            "caption":   lang["FREQUENCY"]
        },
        {
            "alignment": 'center',
            "dataField": 'quantityType',
            "caption":   lang["PEICES_AND_LOTS"]
        },
        {
            "alignment": 'center',
            "dataField": 'quantity',
            "caption":   lang["QUANTITY"]
        },
        {
            "alignment": 'center',
            "dataField": 'dateExpires',
            "dataType":  "date",
            "caption":   lang["DATE_EXPIRES"]
        },
        {
            "alignment": 'center',
            "dataField": 'accountability',
            "caption":   lang["ACCOUNTABILITY_TYPE"]
        },
        {
            "alignment": 'center',
            "dataField": 'critStatus',
            "caption":   lang["CRITERIA_STATUS"]
        },
        {
            "alignment": 'center',
            "dataField": 'numberRowsPerPiece',
            "caption":   lang["NUMBER_OF_ROWS_PER_PIECE"]
        },
        {
            "alignment":    'center',
            "dataField":    'gdtPrimary',
            "caption":      lang["GDT"],
            "cellTemplate": "gdtPrimaryViewTemplate",
        },
        {
            "alignment": 'center',
            "dataField": 'gdtDescription',
            "caption":   lang["GDT_DESC"]
        },
        {
            "alignment": 'center',
            "dataField": 'toolNumbersRequired',
            "caption":   lang["REQUIRE_TOOL_NUMBER_ENTRY"]
        },
        {
            "alignment": 'center',
            "dataField": 'minimumNumberToolsRequired',
            "caption":   lang["MINIMUM_NUM_OF_TOOL_REQUIRED"]
        },
        {
            "alignment": 'center',
            "dataField": 'componentPartNumber',
            "caption":   lang["COMPONENT_PART_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'requireRevision',
            "caption":   lang["REVISION_REQUIRED"]
        },
        {
            "alignment": 'center',
            "dataField": 'isReviewTextRevised',
            "caption":   lang["REVISION_APPR_COMMENT_REVISED"]
        },
        {
            "alignment": 'center',
            "dataField": 'forceCompReplacementCount',
            "caption":   lang["FORCE_COMPONENT_REPLACEMENT_VALUE"]
        },
        {
            "alignment": 'center',
            "dataField": 'prvntIfPriorCritIncmp',
            "caption":   lang["PREVENT_PROCESSING_PRIOR_CRIT_CODE_INCOMP"]
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang["BUSINESS_UNIT"]
        },
        ];
        return columns;
    }

}
