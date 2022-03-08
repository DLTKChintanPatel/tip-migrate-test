// LINT_TAG D8E377C3A16036AD5ECE2E15A9E4C56DE2FEA41BE1CCACAA57848B8BA549C383
'use strict';

class CharManagementFormViewService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    validateSupplier(params) {
        return this.dataService.getSupplierName(params).then(result => result.data);
    }

    getAqlSampleList(request) {
        return this.dataService.getAqlSampleList(request).then(result => result.data);
    }

    getDescriptionListsData(request) {
        return this.dataService.getDescriptionListsData(request).then(result => result.data);
    }

    getCharManagementBubbles(params) {
        return this.dataService.getCharManagementBubbles(params).then(result => result.data);
    }

    completeCharManagement(params) {
        return this.dataService.completeCharManagement(params).then(result => result.data);
    }

    updateCriteriaListAttachments(params) {
        return this.dataService.updateCriteriaListAttachments(params).then(result => result.data);
    }

    getCriteriaByCritSn(params, moduleType) {
        if (moduleType == "RI") {
            return this.dataService.getRiDefaultCriteria(params).then(result => result.data);
        } else {
            return this.dataService.getIpDefaultCriteria(params).then(result => result.data);
        }
    }

    getPartNumberGridColumns(lang) {
        let upperCased50Length = {
            "editorOptions": {
                "maxLength":   50,
                "elementAttr": {
                    "class": "uppercase"
                }
            },
        };
        return [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER,
                ...upperCased50Length
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION,
                ...upperCased50Length
            },
        ];
    }

    getPartNumberHeaderToMapGridColumns(lang) {
        return [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER,
            },
        ];
    }

    getCritListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang.CRITERIA_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'referenceLocation',
                "caption":   lang.REFERENCE_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'completedBy',
                "caption":   lang.COMPLETED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType":  "datetime",
                "caption":   lang.DATE_APPROVED
            },
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang.CRITERIA_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  "datetime",
                "caption":   lang.DATE_COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'approvedBy',
                "caption":   lang.APPROVED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang.DEFECT_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   lang.PROCESS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang.CRITERIA_DESC,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'aql',
                "caption":   lang.AQL,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'measurementReq',
                "caption":   lang.MEASUREMENT_REQURED,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'critDate',
                "dataType":  'datetime',
                "caption":   lang.DATE_REVISED,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'minimumDecimalPrecision',
                "caption":   lang.MINIMUM_DECIMAL_PRECISION
            },
            {
                "alignment": 'center',
                "dataField": 'specMin',
                "caption":   lang.MINIMUM
            },
            {
                "alignment": 'center',
                "dataField": 'specMax',
                "caption":   lang.MAXIMUM
            },
            {
                "alignment": 'center',
                "dataField": 'target',
                "caption":   lang.TARGET
            },
            {
                "alignment": 'center',
                "dataField": 'negativeTolerance',
                "caption":   lang.NEGATIVE_TOLERANCE
            },
            {
                "alignment": 'center',
                "dataField": 'positiveTolerance',
                "caption":   lang.POSITIVE_TOLERANCE
            },
            {
                "alignment": 'center',
                "dataField": 'bilateralTolerance',
                "caption":   lang.BILETERAL_TOLERANCE
            },
            {
                "alignment": 'center',
                "dataField": 'firstarticle',
                "caption":   lang.FIRST_ARTICLE
            },
            {
                "alignment": 'center',
                "dataField": 'lotByLot',
                "caption":   lang.STANDARD_LOT
            },
            {
                "alignment": 'center',
                "dataField": 'rework',
                "caption":   lang.REWORK
            },
            {
                "alignment": 'center',
                "dataField": 'engineering',
                "caption":   lang.ENGINEERING
            },
            {
                "alignment": 'center',
                "dataField": 'classification',
                "caption":   lang.CLASSIFICATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'inspectionLevel',
                "caption":   lang.INSPECTION_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'displayOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'critSn',
                "caption":   lang.SEQUENCE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'spcCritSn',
                "caption":   lang.SPC_CRITERIA_SN
            },
            {
                "alignment": 'center',
                "dataField": 'periodType',
                "caption":   lang.SCHEDULE_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'frequencyType',
                "caption":   lang.FREQUENCY_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'frequency',
                "caption":   lang.FREQUENCY
            },
            {
                "alignment": 'center',
                "dataField": 'quantityType',
                "caption":   lang.PEICES_AND_LOTS
            },
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'dateExpires',
                "dataType":  "date",
                "caption":   lang.DATE_EXPIRES
            },
            {
                "alignment": 'center',
                "dataField": 'accountability',
                "caption":   lang.ACCOUNTABILITY_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'critStatus',
                "caption":   lang.CRITERIA_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'numberRowsPerPiece',
                "caption":   lang.NUMBER_OF_ROWS_PER_PIECE
            },
            {
                "alignment":    'center',
                "dataField":    'gdtPrimary',
                "caption":      lang.GDT,
                "cellTemplate": function (cellElement, cellInfo) {
                    cellElement.append("<div>" + cellInfo.text + "</div>")
                        .css("font-family", "verisurfgdt");
                },
            },
            {
                "alignment": 'center',
                "dataField": 'gdtDescription',
                "caption":   lang.GDT_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumbersRequired',
                "caption":   lang.REQUIRE_TOOL_NUMBER_ENTRY
            },
            {
                "alignment": 'center',
                "dataField": 'minimumNumberToolsRequired',
                "caption":   lang.MINIMUM_NUM_OF_TOOL_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'componentPartNumber',
                "caption":   lang.COMPONENT_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'requireRevision',
                "caption":   lang.REVISION_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'isReviewTextRevised',
                "caption":   lang.REVISION_APPR_COMMENT_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'forceCompReplacementCount',
                "caption":   lang.FORCE_COMPONENT_REPLACEMENT_VALUE
            },
            {
                "alignment": 'center',
                "dataField": 'prvntIfPriorCritIncmp',
                "caption":   lang.PREVENT_PROCESSING_PRIOR_CRIT_CODE_INCOMP
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getParNumPartRevGridColumns(lang) {
        const columns = [
            {
                "alignment":          'center',
                "dataField":          'isPNSelected',
                "dataType":           'boolean',
                "caption":            '',
                "allowEditing":       true,
                "calculateCellValue": function (data) {
                    let cellValue = (data.isPNSelected == true) ? true : false;
                    return cellValue;
                },
                "setCellValue": function ( rowData, value ) {
                    let newValue = ( value == true ? true : false ) ;
                    this.defaultSetCellValue( rowData, newValue );
                }
            },
            {
                "alignment":    'center',
                "dataField":    'partNumPartRev',
                "caption":      lang.PART_NUMBER_PART_REVISION,
                "allowEditing": false
            }
        ];

        return columns;
    }

    static factory (dataService) {
        return new CharManagementFormViewService(dataService);
    }
}

CharManagementFormViewService.factory.$inject = [ 'dataService' ];

export default CharManagementFormViewService;