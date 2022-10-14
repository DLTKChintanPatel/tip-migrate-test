// LINT_TAG B3E1FEAFA9DC0EE6E9CD1E7049786941806C5A78E8F16E12B0F3BDE0DCA9C414
'use strict';
import $log from 'hlog';

class AuditResultService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    setAuditApproval(request) {
        return this.dataService.setAuditApproval(request).then(result => result.data);
    }

    getCriteria(request) {
        return this.dataService.getAuditCriteria(request).then(result => result.data);
    }

    addAuditResult(request) {
        return this.dataService.addAuditResult(request).then(result => result.data);
    }

    updateBlankResult(request) {
        return this.dataService.updateBlankResult(request).then(result => result.data);
    }

    deleteBlankResult(request) {
        return this.dataService.deleteBlankResult(request).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getAmMemoText(request).then(result => result.data);
    }

    getAuditIdentificationData(request) {
        return this.dataService.getAuditIdentificationData(request).then(result => result.data);
    }

    saveCriteriaRow(request, hideLoadPanel) {
        return this.dataService.saveAuditCriteriaRow(request, hideLoadPanel).then(result => result.data);
    }

    findCommonCriteriaAmList(request) {
        return this.dataService.findCommonCriteriaAmList(request).then(result => result.data);
    }

    saveAuditRecord(request) {
        return this.dataService.saveAuditRecord(request).then(result => result.data);
    }

    saveAuditRecordAndCleanup(request, cleanup) {
        return this.dataService.saveAuditRecord(request, cleanup);
    }

    reassignAudit(request) {
        return this.dataService.reassignAudit(request).then(result => result.data);
    }

    unlockAudit(request) {
        return this.dataService.unlockAudit(request).then(result => result.data);
    }

    createLinkedCA(request) {
        return this.dataService.createLinkedCA(request).then(result => result.data);
    }

    getCaTypesListForCaGeneration(request) {
        return this.dataService.getCaTypesListForCaGeneration(request).then(result => result.data);
    }

    getSavedCustomElementDataForAm(request) {
        return this.dataService.getSavedCustomElementDataForAm(request).then(result => result.data);
    }

    saveCustomElementDataForAm(request) {
        return this.dataService.saveCustomElementDataForAm(request).then(result => result.data);
    }

    getAllCustomElements ( params ) {
        return this.dataService.getAllCustomElements( params ).then( result => result.data );
    }

    updateRecordsToElementsRelation ( params ) {
        return this.dataService.updateRecordsToElementsRelation( params ).then( result => result.data );
    }

    getAuditResultGridColumns(lang, $scope, $compile, parent) {
        let columns = [
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.critCode',
                "caption":      lang.CRITERIA_CODE,
                // width: "10%"
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'critDesc',
                "caption":      lang.DESCRIPTION,
                // width: "40%"
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'minScore',
                "caption":      lang.MINIMUM,
                // visible: false
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'maxScore',
                "caption":      lang.MAXIMUM,
                // visible: false
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'weight',
                "caption":      lang.WEIGHT,
                // visible: false
            },
            {
                // cssClass: 'readonly',
                "alignment": 'center',
                "dataField": 'amResult.score',
                "caption":   lang.SCORE,
                // visible: false
            },
            {
                "allowEditing":       false,
                "cssClass":           'readonly',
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
                "alignment":    'center',
                "dataField":    'amResult.pfCode',
                "caption":      lang.PASS_OR_FAIL,
                "cellTemplate": function (container, options) {
                    container.addClass('tip-blue-background');
                    container[0].innerText = options.data.amResult.pfCode ? options.data.amResult.pfCode : "";
                },
                // width: '10%'
            },
            {
                "alignment":          'center',
                "dataField":          'amResult.caRequired',
                "caption":            lang.CA_REQUIRED,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.amResult.caRequired == 'T' || data.amResult.caRequired == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                    setTimeout(() => {
                        parent.checkForCaRequired();
                        $scope.$apply();
                    }, 0);
                },
                // width: '10%'
            },
            {
                "alignment": 'center',
                "dataField": 'amResult.operationStatus',
                "caption":   lang.CRITERIA_STATUS,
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
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.critRev',
                "caption":      lang.CRITERIA_REV,
                // visible: false
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.critType',
                "caption":      lang.CRITERIA_TYPE,
                // visible: false
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.revision',
                "caption":      lang.REVISION,
                // visible: false
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.whoModified',
                "caption":      lang.REVISED_BY,
                // visible: false,
                "cellTemplate": (container, options) => {
                    if (options.data.amResult.whoModified) {
                        container.append(`${options.data.amResult.whoModified} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownRevisedBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.revisionDate',
                "caption":      lang.DATE_REVISED,
                // visible: false,
                "dataType":     'date'
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                // visible: false
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                // visible: false
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.processCode',
                "caption":      lang.PROCESS_CODE,
                // visible: false
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'rowOrder',
                "caption":      lang.ROW_ORDER,
                // visible: false
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.partGroup',
                "caption":      lang.PART_GROUP
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.commCode',
                "caption":      lang.COMMODITY_CODE,
            }
        ];
        return columns;
    }

    getGeneratingCaSelectGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'amResult.critCode',
                "caption":   lang.CRITERIA_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'amResult.critRev',
                "caption":   lang.CRITERIA_REVISION
            }
        ];
        return columns;
    }

    getCaTypeListGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang.CA_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.CA_TYPE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeStyle',
                "caption":   lang.TYPE_STYLE
            },
            {
                "alignment": 'center',
                "dataField": 'caTypeClass',
                "caption":   lang.TYPE_CLASSIFICATION
            }
        ];
        return columns;
    }

    loadDeafaultUiLayoutObj( ) {
        let layout = {
            "primary": [ {
                "id":                  1,
                "elementType":         "text",
                "displayLabelID":      "Lot Code",
                "isVisible":           "",
                "isReadOnly":          "",
                "isDiabled":           "",
                "isRequired":          "",
                "isAdminEditable":     "",
                "isHalfColumn":        "",
                "bindValue":           "",
                "dropdownSelection":   "",
                "radioOptions":        "",
                "attachmentSettings":  "",
                "attachmentSaveEvent": "",
                "buttonEvent":         ""
            },
            {
                "id":                  2,
                "elementType":         "text",
                "displayLabelID":      "Lot Code",
                "isVisible":           "",
                "isReadOnly":          "",
                "isDiabled":           "",
                "isRequired":          "",
                "isAdminEditable":     "",
                "isHalfColumn":        "",
                "bindValue":           "",
                "dropdownSelection":   "",
                "radioOptions":        "",
                "attachmentSettings":  "",
                "attachmentSaveEvent": "",
                "buttonEvent":         ""
            } ],
            "standard": [ {
                "id":                  1,
                "elementType":         "text",
                "displayLabelID":      "Lot Code",
                "isVisible":           "",
                "isReadOnly":          "",
                "isDiabled":           "",
                "isRequired":          "",
                "isAdminEditable":     "",
                "isHalfColumn":        "",
                "bindValue":           "",
                "dropdownSelection":   "",
                "radioOptions":        "",
                "attachmentSettings":  "",
                "attachmentSaveEvent": "",
                "buttonEvent":         ""
            },
            {
                "id":                  2,
                "elementType":         "text",
                "displayLabelID":      "Lot Code",
                "isVisible":           "",
                "isReadOnly":          "",
                "isDiabled":           "",
                "isRequired":          "",
                "isAdminEditable":     "",
                "isHalfColumn":        "",
                "bindValue":           "",
                "dropdownSelection":   "",
                "radioOptions":        "",
                "attachmentSettings":  "",
                "attachmentSaveEvent": "",
                "buttonEvent":         ""
            } ],
            "admin": [ {
                "id":                  1,
                "elementType":         "text",
                "displayLabelID":      "Lot Code",
                "isVisible":           "",
                "isReadOnly":          "",
                "isDiabled":           "",
                "isRequired":          "",
                "isAdminEditable":     "",
                "isHalfColumn":        "",
                "bindValue":           "",
                "dropdownSelection":   "",
                "radioOptions":        "",
                "attachmentSettings":  "",
                "attachmentSaveEvent": "",
                "buttonEvent":         ""
            },
            {
                "id":                  2,
                "elementType":         "text",
                "displayLabelID":      "Lot Code",
                "isVisible":           "",
                "isReadOnly":          "",
                "isDiabled":           "",
                "isRequired":          "",
                "isAdminEditable":     "",
                "isHalfColumn":        "",
                "bindValue":           "",
                "dropdownSelection":   "",
                "radioOptions":        "",
                "attachmentSettings":  "",
                "attachmentSaveEvent": "",
                "buttonEvent":         ""
            } ]
        };

        return layout;
    }

    getAuditToCaListGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'canumber',
                "caption":   lang.CA_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'caStatus',
                "caption":   lang.CA_STATUS
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new AuditResultService(dataService);
    }
}

AuditResultService.factory.$inject = [ 'dataService' ];
export default AuditResultService;

