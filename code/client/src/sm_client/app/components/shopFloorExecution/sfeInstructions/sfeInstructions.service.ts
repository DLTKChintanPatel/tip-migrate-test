import { Injectable } from "@angular/core";
import $log from 'hlog';
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { CustomElementGetSaveDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetSaveDataRequestDTO.model";
import { CustomElementSaveRequestDto } from "src/sm_client/app/common/dataservice/dto/customElementSaveRequestDto.model";
import { DataSegmentOverrideRequestDTO } from "src/sm_client/app/common/dataservice/dto/dataSegmentOverrideRequestDTO.model";
import { GetSfeBatchRecordsRequestDTO } from "src/sm_client/app/common/dataservice/dto/getSfeBatchRecordsRequestDTO.model";
import { MinStepSnRequestDTO } from "src/sm_client/app/common/dataservice/dto/minStepSnRequestDTO.model";
import { SFEInstructionDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/sFEInstructionDataRequestDTO.model";
import { SpcCriteriaListRequestDTO } from "src/sm_client/app/common/dataservice/dto/spcCriteriaListRequestDTO.model";
import { SpcSetupListRequestDTO } from "src/sm_client/app/common/dataservice/dto/spcSetupListRequestDTO.model";
import { TestInspectListRequestDTO } from "src/sm_client/app/common/dataservice/dto/testInspectListRequestDTO.model";
import { TimeLapseOperationDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/timeLapseOperationDataRequestDTO.model";
import { TimeLapseWarningDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/timeLapseWarningDataRequestDTO.model";
import { UpdateWorkOrderOperationStepsRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateWorkOrderOperationStepsRequestDTO.model";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: "root"
})
export class SfeInstructionsService {
    constructor(private angularDataService: AngularDataService) {

    }

    getSFEInstructionData(request: SFEInstructionDataRequestDTO) {
        return this.angularDataService.getSFEInstructionData(request).pipe(map(response => response.body));
    }

    getSfeBatchRecords(params: GetSfeBatchRecordsRequestDTO) {
        return this.angularDataService.getSfeBatchRecords(params).pipe(map(response => response.body));
    }

    validateUserSkillLevelForOperation(request: TestInspectListRequestDTO) {
        return this.angularDataService.validateUserSkillLevelForOperation(request).pipe(map(response => response.body));
    }

    saveCustomElementDataForSn(request: CustomElementSaveRequestDto) {
        return this.angularDataService.saveCustomElementDataForSn(request).pipe(map(response => response.body));
    }

    getSavedCustomElementDataForSn(request: CustomElementGetSaveDataRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForSn(request).pipe(map(response => response.body));
    }

    getMinStepSn(request: MinStepSnRequestDTO) {
        return this.angularDataService.getMinStepSn(request).pipe(map(response => response.body));
    }

    startWorkOrderOperation(request: UpdateWorkOrderOperationStepsRequestDTO) {
        return this.angularDataService.startWorkOrderOperation(request).pipe(map(response => response.body));
    }

    getSavedCustomElementDataForSnAll(request: CustomElementGetSaveDataRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForSnAll(request).pipe(map(response => response.body));
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        $log.info("getAllCustomElements");
        return this.angularDataService.getAllCustomElements(params).pipe(map(response => response.body));
    }

    getSpcSetup(request: SpcSetupListRequestDTO) {
        return this.angularDataService.getSpcSetup(request).pipe(map(response => response.body));
    }

    listSpcCriteria(request: SpcCriteriaListRequestDTO) {
        return this.angularDataService.listSpcCriteria(request).pipe(map(response => response.body));
    }

    getTimeLapseInfoGridData(params: TimeLapseOperationDataRequestDTO) {
        return this.angularDataService.getTimeLapseOperationData(params).pipe(map(response => response.body));
    }

    getDataSegmentOverrideList(params: DataSegmentOverrideRequestDTO) {
        return this.angularDataService.getDataSegmentOverrideList(params).pipe(map(response => response.body));
    }

    checkForTimeLapseWarning(params: TimeLapseWarningDataRequestDTO) {
        return this.angularDataService.getTimeLapseWarningData(params).pipe(map(response => response.body));
    }

    getMaterialExpirViewOverrideGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'whoApproved',
                "caption":   lang["LOGINID"],
            },
            {
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType":  'datetime',
                "caption":   lang["DATE"],
            },
            {
                "alignment": 'center',
                "dataField": 'comments',
                "caption":   lang["COMMENTS"],
            },
        ];
        return columns;
    }

    //TODO: migration: need to change the type of element 
    getSpcDataEntryGridColumns(lang: Map<string, string>, element: any): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'piece',
                "allowEditing": false,
                "visible":      true,
                "caption":      lang["PIECE"],
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'variable',
                "dataType":     'number',
                "allowEditing": true,
                "visible":      true,
                "caption":      lang["VARIABLE"],
                "cellTemplate": (container, options) => {
                    let cellElement = $(container);
                    $(container).addClass(this.getSpcDataEntryCellClass(options.data.variable, element.minimum, element.maximum));
                    cellElement[0].innerText = options.data.variable || "";
                }
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "visible":      true,
                "caption":      lang["REVISED_BY"],
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "allowEditing": false,
                "visible":      true,
                "dataType":     'date',
                "caption":      lang["DATE_REVISED"],
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    getTimeLapseInfoGridColumns(lang: Map<string, string>) {
        var columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "dataType":  'number',
                "caption":   lang["STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'subStepOrder',
                "dataType":  'number',
                "caption":   lang["SUB_DASH_STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'segmentName',
                "caption":   lang["SEGMENT_NAME"],
            },
            {
                "alignment":    'center',
                "dataField":    'duration',
                "dataType":     'number',
                "caption":      lang["DURATION_IN_MINUTES"],
                "cellTemplate": (container, options) => {
                    let cellElement = $(container);
                    $(container).addClass(this.getTimeLapseCellBackgroundColor(options.data.duration,
                        options.data.minDuration, options.data.maxDuration, options.data.warnMinutes));
                    cellElement[0].innerText = options.data.duration || "";
                }
            },
            {
                "alignment": 'center',
                "dataField": 'warnMinutes',
                "dataType":  'number',
                "caption":   lang["WARN_MINUTES"],
            },
            {
                "alignment": 'center',
                "dataField": 'minDuration',
                "dataType":  'number',
                "caption":   lang["MIN_DURATION"],
            },
            {
                "alignment": 'center',
                "dataField": 'maxDuration',
                "dataType":  'number',
                "caption":   lang["MAX_DURATION"],
            }
        ];

        return columns;
    }

    getTimeLapseCellBackgroundColor(value: number, minValue: number, maxValue: number, warnValue: number) {
        if (value) {
            if (!minValue) {
                if (!maxValue) {
                    return 'tip-green-background';
                } else if (value > warnValue && value < maxValue) {
                    return 'tip-yellow-background';
                } else if (value < maxValue) {
                    return 'tip-green-background';
                } else if (value > maxValue) {
                    return 'tip-red-background';
                }
            } else if (value < minValue) {
                return 'tip-red-background';
            } else if (value > warnValue && value < maxValue) {
                return 'tip-yellow-background';
            } else if (value < maxValue) {
                return 'tip-green-background';
            } else if (value > maxValue) {
                return 'tip-red-background';
            }
        }

        return "";
    }

    getSpcDataEntryCellClass(value: number, minValue: number, maxValue: number) {
        if (value) {
            if ((minValue === 0 || minValue) && (value < minValue)) {
                return 'tip-red-background';
            }
            if ((maxValue === 0 || maxValue) && (value > maxValue)) {
                return 'tip-red-background';
            }
        }
        return "";
    }

    getTimeLapseCompletionGridColumns(lang: Map<string, string>): TipGridColumn[] {
        var columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "dataType":  'number',
                "caption":   lang["STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'subStepOrder',
                "dataType":  'number',
                "caption":   lang["SUB_DASH_STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'segmentName',
                "caption":   lang["SEGMENT_NAME"],
            },
            {
                "alignment":    'center',
                "dataField":    'elapsedTime',
                "dataType":     'number',
                "caption":      lang["ELAPSED_TIME"],
                "cellTemplate": (container, options) => {
                    let cellElement = $(container);
                    $(container).addClass(this.getTimeLapseCellBackgroundColor(options.data.elapsedTime,
                        options.data.minDuration, options.data.maxDuration, options.data.warnMinutes));
                    cellElement[0].innerText = options.data.elapsedTime || "";
                }
            },
            {
                "alignment": 'center',
                "dataField": 'warnMinutes',
                "dataType":  'number',
                "caption":   lang["WARN_MINUTES"],
            },
            {
                "alignment": 'center',
                "dataField": 'minDuration',
                "dataType":  'number',
                "caption":   lang["MIN_DURATION"],
            },
            {
                "alignment": 'center',
                "dataField": 'maxDuration',
                "dataType":  'number',
                "caption":   lang["MAX_DURATION"],
            }
        ];

        return columns;
    }

    getTimeLapseCommencementGridColumns(lang: Map<string, string>): TipGridColumn[] {
        var columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'segmentName',
                "caption":   lang["SEGMENT_NAME"],
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "dataType":  'number',
                "caption":   lang["STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'subStepOrder',
                "dataType":  'number',
                "caption":   lang["SUB_STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'completionDate',
                "dataType":  'datetime',
                "caption":   lang["COMPLETION_DATE_TIME"],
            }
        ];

        return columns;
    }
    
}