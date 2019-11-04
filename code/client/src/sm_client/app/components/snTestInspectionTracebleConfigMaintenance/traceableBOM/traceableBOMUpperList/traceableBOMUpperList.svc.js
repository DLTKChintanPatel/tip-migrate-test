// LINT_TAG 5587BF54EC5C8C74071D3342987A1B79935B60B50169FD44AE50E1CAF534BE21
'use strict';

class TraceableBOMUpperListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getTraceableBOMUpperListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'ulPartNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'ulPartRev',
                "caption":   lang.DESIGN_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'datetime',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'bomRevision',
                "caption":   lang.BOM_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrg',
                "caption":   lang.HOST_ORGANIZATION
            },
            {
                "alignment": 'center',
                "dataField": 'bomConfigId',
                "caption":   lang.BOM_CONFIGURATION_ID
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
                "dataField": 'partPlanner',
                "caption":   lang.PART_PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'externallyManaged',
                "caption":   lang.EXTERNALLY_MANAGED
            },
            {
                "alignment": 'center',
                "dataField": 'partCriticalityCode',
                "caption":   lang.PART_CRITICALITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'alternate',
                "caption":   lang.ALTERNATE
            },
        ];
        return columns;
    }

    getTraceableConfiguration(params) {
        return this.dataService.getTraceableBOM(params).then(result => result.data);
    }

    static factory(dataService) {
        return new TraceableBOMUpperListService(dataService);
    }
}

TraceableBOMUpperListService.factory.$inject = [ 'dataService' ];
export default TraceableBOMUpperListService;