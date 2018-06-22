'use strict';

class tcDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getSnSetup() {
        return this.dataService.getSnSetup().then(result => result.data);                    
    }

    getTraceableConfig ( params ) {
        return this.dataService.getTraceableConfig( params ).then( result => result.data );
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    getTcManageIndentureList(request) {
        return this.dataService.getTcManageIndentureList(request).then(result => result.data);
    }

    getLowerLevelGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'llSerialNumber',
                "caption":   lang.LOWER_LEVEL_SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'llPartNumber',
                "caption":   lang.LOWER_LEVEL_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang.DESCRIPTION
            }, 
            {
                "alignment": 'center',
                "dataField": 'partCriticality',
                "caption":   lang.PART_CRITICALITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'llDesignRevision',
                "caption":   lang.LOWER_LEVEL_DESIGN_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'componentRev',
                "caption":   lang.LOWER_LEVEL_BUILD_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'allowRevDifference',
                "caption":   lang.ALLOW_REVISION_DIFFERENCE
            },
            {
                "alignment": 'center',
                "dataField": 'drawingRev',
                "caption":   lang.LOWER_LEVEL_DRAWING_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'drawingNumber',
                "caption":   lang.LOWER_LEVEL_DRAWING_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'llRefDesignator',
                "caption":   lang.REFERENCE_DESIGNATOR
            },
            {
                "alignment": 'center',
                "dataField": 'ulLotCode',
                "caption":   lang.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'llOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'llQuantity',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'totalQuantity',
                "caption":   lang.TOTAL_QUANTITY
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
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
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
                "dataField": 'traceByShelfLife',
                "caption":   lang.TRACE_BY_SHELF_LIFE
            },
            {
                "alignment": 'center',
                "dataField": 'softwareRequired',
                "caption":   lang.SOFTWARE_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'softwareType',
                "caption":   lang.SOFTWARE_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'softwareCscName',
                "caption":   lang.SOFTWARE_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'softwareVersion',
                "caption":   lang.SOFTWARE_VERSION
            },
            {
                "alignment": 'center',
                "dataField": 'itemType',
                "caption":   lang.ITEM_TYPE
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
                "dataType":  "date",
                "dataField": 'llComponentReleaseDate',
                "caption":   lang.COMPONENT_RELEASE_DATE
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
                "dataType":  "date",
                "dataField": 'llEffectStartDate',
                "caption":   lang.COMPONENT_EFFECTIVE_START_DATE
            },
            {
                "alignment": 'center',
                "dataType":  "date",
                "dataField": 'llEffectEndDate',
                "caption":   lang.COMPONENT_EFFECTIVE_END_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":   lang.STORED_UID
            },
            {
                "alignment": 'center',
                "dataField": 'concatenatedUid',
                "caption":   lang.CONCATENATED_UID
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
                "dataField": 'llCustCode',
                "caption":   lang.CUSTOMER_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'rawUid',
                "caption":   lang.RAW_UID
            },
            {
                "alignment": 'center',
                "dataField": 'uidConfirmed',
                "caption":   lang.UID_CONFIRMED
            },
            {
                "alignment": 'center',
                "dataType":  "date",
                "dataField": 'dateConfirmed',
                "caption":   lang.DATE_UID_CONFIRMED
            },
            {
                "alignment": 'center',
                "dataField": 'whoConfirmed',
                "caption":   lang.UID_CONFIRMED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'buildComment',
                "caption":   lang.BUILD_COMMENT
            },
            {
                "alignment": 'center',
                "dataField": 'componentRev',
                "caption":   lang.COMPONENT_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  "date",
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED
            },           
            {
                "alignment": 'center',
                "dataField": 'qaConfirmed',
                "caption":   lang.CONFIRMED
            },
            {
                "alignment": 'center',
                "dataType":  "date",
                "dataField": 'dateQaConfirmed',
                "caption":   lang.DATE_CONFIRMED
            },
            {
                "alignment": 'center',
                "dataField": 'whoQaConfirmed',
                "caption":   lang.CONFIRMED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'exeternallyManaged',
                "caption":   lang.EXTERNALLY_MANAGED
            },
            {
                "alignment": 'center',
                "dataField": 'faiNumber',
                "caption":   lang.FAI_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'llPartPlanner',
                "caption":   lang.PART_PLANNER
            }
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new tcDetailService( dataService );
    }
}

tcDetailService.factory.$inject = [ 'dataService' ];
export default tcDetailService;
