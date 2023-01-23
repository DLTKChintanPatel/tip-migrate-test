import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import { TcBOMRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcBOMRequestDTO.model";
import { TcBOMUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcBOMUpdateRequestDTO.model";
import { TcBOMUpperRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcBOMUpperRequestDTO.model";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";



@Injectable({
    providedIn: 'root'
})
export class TraceableBOMService {

    constructor(private angularDataService: AngularDataService) {
        
    }


    getTraceableBOMAuditList(params: TcBOMRequestDTO) {
        return this.angularDataService.getTraceableBOMAuditList(params).pipe(
            map(response => response.body)
        )
    }

    getTraceableBOM(params: TcBOMRequestDTO) {
        return this.angularDataService.getTraceableBOM(params).pipe(
            map(response => response.body)
        )
    }

    updateTraceableBOM(params: TcBOMUpdateRequestDTO) {
        return this.angularDataService.updateTraceableBOM(params).pipe(
            map(response => response.body)
        )
    }

    getTraceableConfiguration(params: TcBOMRequestDTO) {
        return this.angularDataService.getTraceableBOM(params).pipe(
            map(response => response.body)
        )
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(
            map(response => response.body)
        )
    }

    getSnPwAdmin(params: pwAdminRequestDTO) {
        return this.angularDataService.getSnPwAdmin(params).pipe(
            map(response => response.body)
        )
    }

    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(
            map(response => response.body)
        )
    }


    getTraceableBOMUpperHistoryColumns(lang) {
        const columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'ulRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'bomRevision',
                "caption":   lang.BOM_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'ulPartNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ulPartRev',
                "caption":   lang.DESIGN_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'ulPartNumber',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'datetime',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'lineReplaceableUnit',
                "caption":   lang.LINE_REPLACEABLE_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'customerReportable',
                "caption":   lang.CUSTOMER_REPORTABLE
            },
            {
                "alignment": 'center',
                "dataField": 'ulPartPlanner',
                "caption":   lang.PART_PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'alternate',
                "caption":   lang.ALTERNATE
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   lang.HOST_ORGANIZATION
            }
        ];

        return columns;
    }

    getTraceableBOMLowerHistoryColumns(lang) {
        const columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'llPartNumber',
                "caption":   lang.LOWER_LEVEL_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'llOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'llDesignRevision',
                "caption":   lang.LOWER_LEVEL_DESIGN_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'llRefDesignator',
                "caption":   lang.REFERENCE_DESIGNATOR
            },
            {
                "alignment": 'center',
                "dataField": 'llQuantity',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'llQtyType',
                "caption":   lang.QUANTITY_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang.DATE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'receiverNumber',
                "caption":   lang.RECEIVER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang.HEAT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceCode',
                "caption":   lang.TRACE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceBySerialNumber',
                "caption":   lang.TRACE_BY_SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'traceByLotCode',
                "caption":   lang.TRACE_BY_LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceByDateCode',
                "caption":   lang.TRACE_BY_DATE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceByReceiverNumber',
                "caption":   lang.TRACE_BY_RECEIVER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'traceByHeatCode',
                "caption":   lang.TRACE_BY_HEAT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceByTraceCode',
                "caption":   lang.TRACE_BY_TRACE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceByWorkOrder',
                "caption":   lang.TRACE_BY_WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'traceByUid',
                "caption":   lang.TRACE_BY_UID
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentFindNumber',
                "caption":   lang.COMPONENT_FIND_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentLnNumber',
                "caption":   lang.COMPONENT_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentType',
                "caption":   lang.COMPONENT_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentRelease',
                "caption":   lang.COMPONENT_RELEASED
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentReleaseDate',
                "caption":   lang.COMPONENT_RELEASE_DATE,
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a"
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentBomConfigId',
                "caption":   lang.BOM_CONFIGURATION_ID
            },
            {
                "alignment": 'center',
                "dataField": 'llMakeBuy',
                "caption":   lang.MAKE_OR_BUY
            },
            {
                "alignment": 'center',
                "dataField": 'llEffectStartDate',
                "caption":   lang.COMPONENT_EFFECTIVE_START_DATE,
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a"
            },
            {
                "alignment": 'center',
                "dataField": 'llEffectEndDate',
                "caption":   lang.COMPONENT_EFFECTIVE_END_DATE,
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a"
            },
            {
                "alignment": 'center',
                "dataField": 'traceByShelfLife',
                "caption":   lang.TRACE_BY_SHELF_LIFE
            },
            {
                "alignment": 'center',
                "dataField": 'lifeCycleDuration',
                "caption":   lang.LIFE_CYCLE_DURATION
            },
            {
                "alignment": 'center',
                "dataField": 'timeControlledItem',
                "caption":   lang.TIME_CONTROLLED_ITEM
            },
            {
                "alignment": 'center',
                "dataField": 'softwareRequired',
                "caption":   lang.SOFTWARE_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'lineReplaceableUnit',
                "caption":   lang.LINE_REPLACEABLE_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'customerReportable',
                "caption":   lang.CUSTOMER_REPORTABLE
            },
            {
                "alignment": 'center',
                "dataField": 'llPartPlanner',
                "caption":   lang.LOWER_LEVEL_PART_PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'phantomNextAssembly',
                "caption":   lang.PHANTOM_NEXT_ASSEMBLY
            },
            {
                "alignment": 'center',
                "dataField": 'ecpNumber',
                "caption":   lang.ECP_NUMBER
            }
        ];

        return columns;
    }

}