// LINT_TAG 4466A78A8BCC0262CE155C23126946283AC88698C662F446C86C77E213A0B466
'use strict';
import $log from 'hlog';

class SpecificInstructionDetailsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    updateRecordsToElementsRelation ( params ) {
        return this.dataService.updateRecordsToElementsRelation( params ).then( result => result.data );
    }

    getAllCustomElements ( params ) {
        return this.dataService.getAllCustomElements( params ).then( result => result.data );
    }

    getAuditTrailListGridColumns(lang) {
        let self = this;
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'specInstOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'subStepOrder',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'specInstRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
        ];
        return columns;
    }

    getTimeLapseEventListColumns(lang, screenIsViewOnly) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'label',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.SEGMENT_NAME,
            },
            {
                "alignment":          'center',
                "dataField":          'elementType',
                "allowEditing":       false,
                "cssClass":           'readonly',
                "caption":            lang.SEGMENT_TYPE,
                "calculateCellValue": function (data) {
                    let cellvalue = null;
                    if (data.elementType == 'datetime')
                        cellvalue = lang.DATE_AND_TIME;
                    else if (data.elementType == 'timeLapseEvent')
                        cellvalue = lang.TIME_LAPSE_EVENT;

                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'warnPriorToFailure',
                "caption":            lang.WARN_PRIOR_TO_FAILURE,
                "cssClass":           'readonly',
                "allowEditing":       false,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.warnPriorToFailure == 'T' || data.warnPriorToFailure == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'warnMinutes',
                "dataType":           'number',
                "cssClass":           'readonly',
                "caption":            lang.WARN_MINUTES,
                "allowEditing":       false,
                "calculateCellValue": function (data) {
                    let cellvalue = data.warnMinutes ? data.warnMinutes : null;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'minDuration',
                "dataType":           'number',
                "cssClass":           'readonly',
                "caption":            lang.MINIMUM_DURATION,
                "allowEditing":       false,
                "calculateCellValue": function (data) {
                    let cellvalue = data.minDuration ? data.minDuration : null;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'maxDuration',
                "dataType":           'number',
                "cssClass":           'readonly',
                "caption":            lang.MAXIMUM_DURATION,
                "allowEditing":       false,
                "calculateCellValue": function (data) {
                    let cellvalue = data.maxDuration ? data.maxDuration : null;
                    return cellvalue;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'operationCodeCollectionPk',
                "dataType":     'text',
                "allowEditing": !screenIsViewOnly,
                "caption":      lang.OPERATION_CODE_COLLECTION,
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrder',
                "dataType":     'number',
                "allowEditing": !screenIsViewOnly,
                "caption":      lang.STEP_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'subStepOrder',
                "dataType":     'number',
                "allowEditing": !screenIsViewOnly,
                "caption":      lang.SUB_STEP_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'operationCodeEvaluated',
                "dataType":     'text',
                "cssClass":     'readonly',
                "caption":      lang.OPERATION_CODE_EVALUATED,
                "allowEditing": false
            }
        ];
        return columns;
    }

    dateToFrmtDate(dateObj) {
        let date = new Date(dateObj);
        var str = "" + (date.getMonth() + 1);
        var pad = "00";
        var month = pad.substring(0, pad.length - str.length) + str;
        str = "" + date.getDate();
        var day = pad.substring(0, pad.length - str.length) + str;
        pad = "0000";
        str = "" + date.getFullYear();
        var year = pad.substring(0, pad.length - str.length) + str;
        let frmtDate = (month + '/' + day + '/' +  year);
        return frmtDate;
    }

    getSpecificInstructionAuditTrail(params) {
        return this.dataService.getSpecificInstructionQueryResult(params).then(result => result.data);
    }

    saveOrUpdateSpecificInstructionData(params) {
        return this.dataService.saveOrUpdateSpecificInstructionData(params).then(result => result.data);
    }

    getSnSetup () {
        return this.dataService.getSnSetup().then( result => result.data );
    }

    validateAssetNumberOrFamily(params) {
        return this.dataService.validateAssetNumberOrFamily(params).then(result => result.data);
    }

    static factory(dataService) {
        return new SpecificInstructionDetailsService(dataService);
    }
}

SpecificInstructionDetailsService.factory.$inject = [ 'dataService' ];
export default SpecificInstructionDetailsService;