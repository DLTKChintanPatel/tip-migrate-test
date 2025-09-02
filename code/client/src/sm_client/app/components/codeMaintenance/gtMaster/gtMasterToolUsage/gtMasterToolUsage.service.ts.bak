import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { GtMasterUsageRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtMasterUsageRequestDTO.model";

@Injectable({
    providedIn: 'root'
})
export class GtMasterToolUsageService {
    constructor(private angularDataService: AngularDataService) {}

    getGtMasterToolUsage(params: GtMasterUsageRequestDTO) {
        return this.angularDataService.getGtMasterToolUsage(params).pipe(
            map(res => res.body)
        );
    }
    
    getToolUsageListGridColumns(lang): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'module',
                "caption":   lang.MODULE
            },
            {
                "alignment": 'center',
                "dataField": 'moduleSn',
                "caption":   lang.SEQUENCE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'receiverNum',
                "caption":   lang.RECEIVED_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'dateUsed',
                "dataType":  'date',
                "caption":   lang.DATE_TOOL_USED
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.TOOL_USED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang.CRITERIA_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'operation',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'locateCode',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            }, {
                "alignment": 'center',
                "dataField": 'deptNumber',
                "caption":   lang.DEPARTMENT_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            }, {
                "alignment": 'center',
                "dataField": 'programCode',
                "caption":   lang.PROGRAM_CODE
            }, {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            }, {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            }, {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT
            }
        ];
        return columns;
    }
}