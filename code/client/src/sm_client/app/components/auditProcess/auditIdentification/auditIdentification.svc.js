// LINT_TAG 6BBB47B9B8913CA4C9083FA7B52B7C4278C37F23CD3035AD0401C9157476FECF
'use strict';
import $log from 'hlog';

class AuditIdentificationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    createOrUpdateAudit(request) {
        return this.dataService.createOrUpdateAudit(request).then(result => result.data);
    }

    getAuditIdentificationData(request) {
        return this.dataService.getAuditIdentificationData(request).then(result => result.data);
    }

    validateSupplier(params) {
        return this.dataService.getSupplierName(params).then(result => result.data);
    }

    saveAmAuditToCommodity(request) {
        return this.dataService.saveAmAuditToCommodity(request).then(result => result.data);
    }

    deleteAmAuditToCommodity(request) {
        return this.dataService.deleteAmAuditToCommodity(request).then(result => result.data);
    }

    saveAmAuditToPartNumber(request) {
        return this.dataService.saveAmAuditToPartNumber(request).then(result => result.data);
    }

    deleteAmAuditToPartNumber(request) {
        return this.dataService.deleteAmAuditToPartNumber(request).then(result => result.data);
    }

    savePartGroupList(request) {
        return this.dataService.savePartGroupList(request).then(result => result.data);
    }

    deletePartGroupList(request) {
        return this.dataService.deletePartGroupList(request).then(result => result.data);
    }

    saveProcessCodeList(request) {
        return this.dataService.saveProcessCodeList(request).then(result => result.data);
    }

    deleteProcessCodeList(request) {
        return this.dataService.deleteProcessCodeList(request).then(result => result.data);
    }

    auditInitiate(request) {
        return this.dataService.auditInitiate(request).then(result => result.data);
    }

    getSavedCustomElementDataForAm ( request ) {
        return this.dataService.getSavedCustomElementDataForAm( request ).then( result => result.data );
    }

    saveCustomElementDataForAm ( request ) {
        return this.dataService.saveCustomElementDataForAm( request ).then( result => result.data );
    }

    getAllCustomElements ( params ) {
        return this.dataService.getAllCustomElements( params ).then( result => result.data );
    }

    updateRecordsToElementsRelation ( params ) {
        return this.dataService.updateRecordsToElementsRelation( params ).then( result => result.data );
    }

    getProcessCodeListGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   lang.PROCESS_CODE
            }, {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang.PROCESS_CODE_DESCRIPTION
            }, {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "cellTemplate": (container, options) => {
                    if (options.data.whoModified) {
                        container.append(`${options.data.whoModified} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownProcessCodeRevisedBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
            }, {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date'
            }, {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }, {
                "alignment": 'center',
                "dataField": 'origBusinessUnit',
                "caption":   lang.ORIGINATING_BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getCommodityCodeListGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   lang.COMMODITY_CODE
            }, {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang.COMMODITY_CODE_DESCRIPTION
            }, {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "cellTemplate": (container, options) => {
                    if (options.data.whoModified) {
                        container.append(`${options.data.whoModified} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownCommodityCodeRevisedBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
            }, {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date'
            }, {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }, {
                "alignment": 'center',
                "dataField": 'origBusinessUnit',
                "caption":   lang.ORIGINATING_BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getPartGroupListGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   lang.PART_GROUP
            }, {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang.PART_GROUP_DESCRIPTION
            }, {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "cellTemplate": (container, options) => {
                    if (options.data.whoModified) {
                        container.append(`${options.data.whoModified} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownPartGroupRevisedBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
            }, {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date'
            }, {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }, {
                "alignment": 'center',
                "dataField": 'origBusinessUnit',
                "caption":   lang.ORIGINATING_BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getPartNumberListGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang.PART_NUMBER_DESCRIPTION
            }, {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "cellTemplate": (container, options) => {
                    if (options.data.whoModified) {
                        container.append(`${options.data.whoModified} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownPartNumberRevisedBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
            }, {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date'
            }, {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }, {
                "alignment": 'center',
                "dataField": 'origBusinessUnit',
                "caption":   lang.ORIGINATING_BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getCriteriaColumns(lang) {
        let columns = [
            {
                "allowEditing": false,
                // "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.critCode',
                "caption":      lang.CRITERIA_CODE,
                // width: "10%"
            },
            {
                "allowEditing": false,
                // "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'critDesc',
                "caption":      lang.DESCRIPTION,
                // width: "40%"
            },
            {
                "allowEditing": false,
                // "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'minScore',
                "caption":      lang.MINIMUM,
                // visible: false
            },
            {
                "allowEditing": false,
                // "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'maxScore',
                "caption":      lang.MAXIMUM,
                // visible: false
            },
            {
                "allowEditing": false,
                // "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'weight',
                "caption":      lang.WEIGHT,
                // visible: false
            },
            {
                // cssClass: 'readonly',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'amResult.score',
                "caption":      lang.SCORE,
                // visible: false
            },
            {
                "allowEditing":       false,
                // "cssClass":           'readonly',
                "alignment":          'center',
                "dataField":          'weightedScore',
                "caption":            lang.WEIGHTED_SCORE,
                // "visible":            false,
                "calculateCellValue": (row) => {
                    let maxScore = row.maxScore || row.maxScore == 0 ? row.maxScore : 1;
                    let minScore = row.minScore || row.minScore == 0 ? row.minScore : 0;
                    let weight = row.weight || row.weight == 0 ? row.weight : 1;
                    let score = row.amResult.score ? row.amResult.score : 0;
                    return score * weight;
                    // return ((score - minScore) / (maxScore - minScore)) * weight;
                }
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'amResult.pfCode',
                "caption":      lang.PASS_OR_FAIL,
                "cellTemplate": function (container, options) {
                    // container.addClass('tip-blue-background');
                    container[0].innerText = options.data.amResult.pfCode ? options.data.amResult.pfCode : "";
                },
                // width: '10%'
            },
            {
                "allowEditing":       false,
                "alignment":          'center',
                "dataField":          'amResult.caRequired',
                "caption":            lang.CA_REQUIRED,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.amResult.caRequired == 'T' || data.amResult.caRequired == true) ? true : false;
                    return cellvalue;
                },
                // width: '10%'
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'amResult.operationStatus',
                "caption":      lang.CRITERIA_STATUS,
                // width: '10%'
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.caNumber',
                "caption":      lang.CA_NUMBER,
                // width: '20%'
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.skillLevel',
                "caption":      lang.SKILL_LEVEL,
                // visible: false
            },
            {
                "allowEditing": false,
                // "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.critRev',
                "caption":      lang.CRITERIA_REV,
                // visible: false
            },
            {
                "allowEditing": false,
                // "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.critType',
                "caption":      lang.CRITERIA_TYPE,
            },
            {
                "allowEditing": false,
                // "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.revision',
                "caption":      lang.REVISION,
            },
            {
                "allowEditing": false,
                // "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.whoModified',
                "caption":      lang.REVISED_BY,
            },
            {
                "allowEditing": false,
                // "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.revisionDate',
                "caption":      lang.DATE_REVISED,
                // visible: false,
                "dataType":     'date'
            },
            {
                "allowEditing": false,
                // "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                // visible: false
            },
            {
                "allowEditing": false,
                // "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                // visible: false
            },
            {
                "allowEditing": false,
                // "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'processCode',
                "caption":      lang.PROCESS_CODE,
                // visible: false
            },
            {
                "allowEditing": false,
                // "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'rowOrder',
                "caption":      lang.ROW_ORDER,
                // visible: false
            },
        ];
        return columns;
    }

    static factory (dataService) {
        return new AuditIdentificationService(dataService);
    }
}

AuditIdentificationService.factory.$inject = [ 'dataService' ];
export default AuditIdentificationService;
