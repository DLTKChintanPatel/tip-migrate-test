// LINT_TAG 744B58077EC92DE7BFE51ADDECE15F81172CED06C7C04DD571473F959EECDAE2
'use strict';
import $log from 'hlog';

class sfeInstructionsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSFEInstructionData(request) {
        return this.dataService.getSFEInstructionData(request).then(result => result.data);
    }

    getSfeBatchRecords(params) {
        return this.dataService.getSfeBatchRecords(params).then(result => result.data);
    }

    validateUserSkillLevelForOperation(request) {
        return this.dataService.validateUserSkillLevelForOperation(request).then(result => result.data);
    }

    saveCustomElementDataForSn(request) {
        return this.dataService.saveCustomElementDataForSn(request).then(result => result.data);
    }

    getSavedCustomElementDataForSn(request) {
        return this.dataService.getSavedCustomElementDataForSn(request).then(result => result.data);
    }

    getMinStepSn(request) {
        return this.dataService.getMinStepSn(request).then(result => result.data);
    }

    startWorkOrderOperation(request) {
        return this.dataService.startWorkOrderOperation(request).then(result => result.data);
    }

    getSavedCustomElementDataForSnAll(request) {
        return this.dataService.getSavedCustomElementDataForSnAll(request).then(result => result.data);
    }

    getAllCustomElements(params) {
        $log.info("getAllCustomElements");
        return this.dataService.getAllCustomElements(params).then(result => result.data);
    }

    getSpcSetup(request) {
        return this.dataService.getSpcSetup(request).then(result => result.data);
    }

    listSpcCriteria(request) {
        return this.dataService.listCriteria(request).then(result => result.data);
    }

    getTimeLapseInfoGridData(params) {
        return this.dataService.getTimeLapseOperationData(params).then(result => result.data);
    }

    getDataSegmentOverrideList(params) {
        return this.dataService.getDataSegmentOverrideList(params).then(result => result.data);
    }

    getMaterialExpirViewOverrideGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'whoApproved',
                "caption":   lang.LOGINID
            },
            {
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType":  'datetime',
                "caption":   lang.DATE
            },
            {
                "alignment": 'center',
                "dataField": 'comments',
                "caption":   lang.COMMENTS
            },
        ];
        return columns;
    }

    getSpcDataEntryGridColumns(lang, element) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'piece',
                "allowEditing": false,
                "visible":      true,
                "caption":      lang.PIECE,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'variable',
                "dataType":     'number',
                "allowEditing": true,
                "visible":      true,
                "caption":      lang.VARIABLE,
                "cellTemplate": (container, options) => {
                    container.addClass(this.getSpcDataEntryCellClass(options.data.variable, element.minimum, element.maximum));
                    container[0].innerText = options.data.variable || "";
                }
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "visible":      true,
                "caption":      lang.REVISED_BY,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "allowEditing": false,
                "visible":      true,
                "dataType":     'date',
                "caption":      lang.DATE_REVISED,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    getTimeLapseInfoGridColumns(lang) {
        var columns = [
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "dataType":  'number',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'subStepOrder',
                "dataType":  'number',
                "caption":   lang.SUB_DASH_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'segmentName',
                "caption":   lang.SEGMENT_NAME
            },
            {
                "alignment":    'center',
                "dataField":    'duration',
                "dataType":     'number',
                "caption":      lang.DURATION_IN_MINUTES,
                "cellTemplate": (container, options) => {
                    container.addClass(this.getTimeLapseCellBackgroundColor(options.data.duration,
                        options.data.minDuration, options.data.maxDuration, options.data.warnMinutes));
                    container[0].innerText = options.data.duration || "";
                }
            },
            {
                "alignment": 'center',
                "dataField": 'warnMinutes',
                "dataType":  'number',
                "caption":   lang.WARN_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'minDuration',
                "dataType":  'number',
                "caption":   lang.MIN_DURATION
            },
            {
                "alignment": 'center',
                "dataField": 'maxDuration',
                "dataType":  'number',
                "caption":   lang.MAX_DURATION
            }
        ];

        return columns;
    }

    getTimeLapseCellBackgroundColor(value, minValue, maxValue, warnValue) {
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

    getSpcDataEntryCellClass(value, minValue, maxValue) {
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

    getTimeLapseCompletionGridColumns(lang) {
        var columns = [
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "dataType":  'number',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'subStepOrder',
                "dataType":  'number',
                "caption":   lang.SUB_DASH_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'segmentName',
                "caption":   lang.SEGMENT_NAME
            },
            {
                "alignment":    'center',
                "dataField":    'elapsedTime',
                "dataType":     'number',
                "caption":      lang.ELAPSED_TIME,
                "cellTemplate": (container, options) => {
                    container.addClass(this.getTimeLapseCellBackgroundColor(options.data.elapsedTime,
                        options.data.minDuration, options.data.maxDuration, options.data.warnMinutes));
                    container[0].innerText = options.data.elapsedTime || "";
                }
            },
            {
                "alignment": 'center',
                "dataField": 'warnMinutes',
                "dataType":  'number',
                "caption":   lang.WARN_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'minDuration',
                "dataType":  'number',
                "caption":   lang.MIN_DURATION
            },
            {
                "alignment": 'center',
                "dataField": 'maxDuration',
                "dataType":  'number',
                "caption":   lang.MAX_DURATION
            }
        ];

        return columns;
    }

    getTimeLapseCommencementGridColumns(lang) {
        var columns = [
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'segmentName',
                "caption":   lang.SEGMENT_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "dataType":  'number',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'subStepOrder',
                "dataType":  'number',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'completionDate',
                "dataType":  'datetime',
                "caption":   lang.COMPLETION_DATE_TIME
            }
        ];

        return columns;
    }

    checkForTimeLapseWarning(params) {
        return this.dataService.getTimeLapseWarningData(params).then(result => result.data);
    }

    static factory(dataService) {
        return new sfeInstructionsService(dataService);
    }
}

sfeInstructionsService.factory.$inject = [ 'dataService' ];
export default sfeInstructionsService;
