// LINT_TAG ABAD1E6DD1215D7A50AEFC9F5640353B3E980B9606F13D9A9538A359D09E5173
'use strict';

class TraceableBOMService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getTraceableBOMUpperHistoryColumns(lang) {
        const columns = [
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
        const columns = [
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

    getTraceableBOMAuditList(params) {
        return this.dataService.getTraceableBOMAuditList(params).then(result => result.data);
    }

    getTraceableBOM(params) {
        return this.dataService.getTraceableBOM(params).then(result => result.data);
    }

    updateTraceableBOM(params) {
        return this.dataService.updateTraceableBOM(params).then(result => result.data);
    }

    getTraceableConfiguration(params) {
        return this.dataService.getTraceableBOM(params).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    getSnPwAdmin(params) {
        return this.dataService.getSnPwAdmin(params).then(result => result.data);
    }

    static factory(dataService) {
        return new TraceableBOMService(dataService);
    }
}

TraceableBOMService.factory.$inject = [ 'dataService' ];
export default TraceableBOMService;