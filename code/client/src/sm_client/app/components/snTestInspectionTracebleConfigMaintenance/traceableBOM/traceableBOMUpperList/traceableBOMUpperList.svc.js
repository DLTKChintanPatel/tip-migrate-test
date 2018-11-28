// LINT_TAG 23F99D4939A656948C3BD65F7722A090DA3B7C93A35641581EF53CCEB5237237
'use strict';

class TraceableBOMUpperListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getTraceableBOMUpperListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'ulPartNumber',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'partDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'designRevision',
                caption: lang.DESIGN_REVISION
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'revDate',
                caption: lang.DATE_REVISED,
                calculateCellValue: data => this.dataService.dateToFrmtDateDetailed(data.dateModified)
            },
            {
                alignment: 'center',
                dataField: 'bomRevision',
                caption: lang.BOM_REVISION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'hostOrg',
                caption: lang.HOST_ORGANIZATION
            },
            {
                alignment: 'center',
                dataField: 'bomConfigurationId',
                caption: lang.BOM_CONFIGURATION_ID
            },
            {
                alignment: 'center',
                dataField: 'lineReplaceableUnit',
                caption: lang.LINE_REPLACEABLE_UNIT
            },
            {
                alignment: 'center',
                dataField: 'customerReportable',
                caption: lang.CUSTOMER_REPORTABLE
            },
            {
                alignment: 'center',
                dataField: 'partPlanner',
                caption: lang.PART_PLANNER
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new TraceableBOMUpperListService(dataService);
    }
}

TraceableBOMUpperListService.factory.$inject = ['dataService'];
export default TraceableBOMUpperListService;