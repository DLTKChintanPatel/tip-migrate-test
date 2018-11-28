// LINT_TAG 4CBE8AFA72D4725936F0D7E1E9078FD0F977C3AB2237FFADB0325003D5244B31
'use strict';

class ReceivingInspectionCriteriaService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        // TODO: replace unknown data field with proper binding later
        let columns = [{
                alignment: 'center',
                dataField: 'critCode',
                caption: lang.CRITERIA_CODE
            },
            {
                alignment: 'center',
                dataField: 'critDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'planCode',
                caption: lang.METHOD
            },
            {
                alignment: 'center',
                dataField: 'faiComplete',
                caption: lang.FAI_COMPLETE
            },
            {
                alignment: 'center',
                dataField: 'currentLevel',
                caption: lang.CURRENT_LEVEL
            },
            {
                alignment: 'center',
                dataField: 'inspectionLevel',
                caption: lang.INSPECTION_LEVEL
            },
            {
                alignment: 'center',
                dataField: 'aql',
                caption: lang.AQL
            },
            {
                alignment: 'center',
                dataField: 'sampleSize',
                caption: lang.SAMPLE_SIZE
            },
            {
                alignment: 'center',
                dataField: 'rejectQty',
                caption: lang.C
            },
            {
                alignment: 'center',
                dataField: 'passQty',
                caption: lang.PASS_QUANTITY
            },
            {
                alignment: 'center',
                dataField: 'failQty',
                caption: lang.FAIL_QUANTITY
            },
            {
                alignment: 'center',
                dataField: 'operationStatus',
                caption: lang.CRITERIA_STATUS
            },
            {
                alignment: 'center',
                dataField: 'defectCode',
                caption: lang.DEFECT_CODE
            },
            {
                alignment: 'center',
                dataField: 'defectLocation',
                caption: lang.DEFECT_LOCATION
            },
            {
                alignment: 'center',
                dataField: 'classification',
                caption: lang.CLASSIFICATION_CODE
            },
            {
                alignment: 'center',
                dataField: 'childNcsn',
                caption: lang.NC_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'ncStatus',
                caption: lang.NC_STATUS
            },
            {
                alignment: 'center',
                dataField: 'measurementReq',
                caption: lang.MEASUREMENT_REQUIRED
            },
            {
                alignment: 'center',
                dataField: 'skillLevel',
                caption: lang.SKILL_LEVEL
            },
            {
                alignment: 'center',
                dataField: 'componentPartNumber',
                caption: lang.COMPONENT_PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'componentPartDesc',
                caption: lang.COMPONENT_PART_NUMBER_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'referenceLocation',
                caption: lang.REFERENCE_LOCATION
            },
            {
                alignment: 'center',
                dataField: 'loginId',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'revisionDate',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'critRev',
                caption: lang.REVISION
            },
            {
                alignment: 'center',
                dataField: 'critType',
                caption: lang.CRITERIA_TYPE
            },
            {
                alignment: 'center',
                dataField: 'originatingBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'serialNum',
                caption: lang.SERIAL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'piece',
                caption: lang.PIECE
            },
            {
                alignment: 'center',
                dataField: 'measure',
                caption: lang.VARIABLE_ACTUAL
            },
            {
                alignment: 'center',
                dataField: 'specMin',
                caption: lang.MIN_FOR_CRITERIA_COLUMN
            },
            {
                alignment: 'center',
                dataField: 'target',
                caption: lang.TARGET
            },
            {
                alignment: 'center',
                dataField: 'specMax',
                caption: lang.MAX_FOR_CRITERIA_COLUMN
            },
            {
                alignment: 'center',
                dataField: 'units2',
                caption: lang.UOM
            },
            {
                alignment: 'center',
                dataField: 'minDecimalPrecision',
                caption: lang.MINIMUM_DECIMAL_PRECISION
            },
            {
                alignment: 'center',
                dataField: 'measurementType',
                caption: lang.AV_TYPE
            },
            {
                alignment: 'center',
                dataField: 'attribute',
                caption: lang.ATTRIBUTE
            },
            {
                alignment: 'center',
                dataField: 'actionCode',
                caption: lang.ACTION
            },
            {
                alignment: 'center',
                dataField: 'findingCode',
                caption: lang.FINDING
            },
        ];
        return columns;
    }

    queryRIList(params) {
        return this.dataService.queryRIList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ReceivingInspectionCriteriaService(dataService);
    }
}

ReceivingInspectionCriteriaService.factory.$inject = ['dataService'];
export default ReceivingInspectionCriteriaService;
