// LINT_TAG B222C7A3384EF1BC5D8567F6110EB9386B215FA371E04F6D5A12F55587821440
'use strict';
import $log from 'hlog';
import lodash from 'lodash';

class GtProcessToolCriteriaService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    listActionCodes(params) {
        return this.dataService.listActionCodes(params).then(result => result.data);
    }

    listFindingCodes(params) {
        return this.dataService.listFindingCodes(params).then(result => result.data);
    }

    getGtToolCriteriaColumns(lang) {
        return [
            {
                "alignment":    "center",
                "dataField":    'gtsn',
                "caption":      lang.SEQUENCE_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'critCode',
                "caption":      lang.CRITERIA_CODE,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'critDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            //Cant find serial number in Db
            // {
            //     "alignment":    "center",
            //     "dataField":    '',
            //     "caption":      lang.SERIAL_NUMBER,
            //     "allowEditing": false,
            //     "cssClass":     'readonly',
            // },
            {
                "alignment":    "center",
                "dataField":    'piece',
                "caption":      lang.PIECE,
                "allowEditing": true,
            },
            {
                "alignment":    "center",
                "dataField":    'minimumNumberToolsRequired',
                "caption":      lang.MINIMUM_NUMBER_OF_TOOL_REQUIRED,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'minimumDecimalPrecision',
                "caption":      lang.MINIMUM_DECIMAL_PRECISION,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'specMin',
                "caption":      lang.MIN,
                "allowEditing": false,
                "cssClass":     'readonly',
                "cellTemplate": function ( container, options ) {
                    if (options.data.specMin != null && options.data.minimumDecimalPrecision != null) {
                        container[0].innerText = Number(options.data.specMin).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        container[0].innerText = options.data.specMin;
                    }
                }
            },
            {
                "alignment":    "center",
                "dataField":    'target',
                "caption":      lang.TARGET,
                "allowEditing": false,
                "cssClass":     'readonly',
                "cellTemplate": function ( container, options ) {
                    if (options.data.target != null && options.data.minimumDecimalPrecision != null) {
                        container[0].innerText = Number(options.data.target).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        container[0].innerText = options.data.target;
                    }
                },
            },
            {
                "alignment":    "center",
                "dataField":    'specMax',
                "caption":      lang.MAX,
                "allowEditing": false,
                "cssClass":     'readonly',
                "cellTemplate": function ( container, options ) {
                    if (options.data.specMax != null && options.data.minimumDecimalPrecision != null) {
                        container[0].innerText = Number(options.data.specMax).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        container[0].innerText = options.data.specMax;
                    }
                }
            },
            {
                "alignment":    "center",
                "dataField":    'units2',
                "caption":      lang.UOM,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            //duplicate measure required
            // {
            //     "alignment":    "center",
            //     "dataField":    '',
            //     "caption":      lang.REQUIRED,
            //     "allowEditing": false,
            //     "cssClass":     'readonly',
            // },
            {
                "alignment":    "center",
                "dataField":    'measurementType',
                "caption":      lang.AV_TYPE,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'measure',
                "caption":      lang.VARIABLE_ACTUAL,
                "dataType":     'string',
                "cellTemplate": function (container, options) {
                    if (options.data.measure != null && options.data.minimumDecimalPrecision != null) {
                        container.append(`${Number(options.data.measure).toFixed(options.data.minimumDecimalPrecision)} `);
                    } else if (options.data.measure) {
                        container.append(`${options.data.measure}`);
                    } else {
                        container.append(`${""} `);
                    }
                    if (options.data.measurementType == "A") {
                        container.addClass('readonly');
                    } else {
                        if (options.data.measure || options.data.measure === 0) {
                            if ((options.data.specMin || options.data.specMin === 0) && (options.data.specMax || options.data.specMax === 0)) {
                                if ((options.data.measure >= options.data.specMin) && (options.data.measure <= options.data.specMax)) {
                                      container.addClass('tip-green-background');
                                } else {
                                      container.addClass('tip-red-background');
                                }
                              } else if ((options.data.specMin || options.data.specMin === 0) && !options.data.specMax) {
                                if ((options.data.measure >= options.data.specMin)) {
                                    container.addClass('tip-green-background');
                                } else {
                                    container.addClass('tip-red-background');
                                }
                            } else if ((options.data.specMax || options.data.specMax === 0) && !options.data.specMin) {
                                if ((options.data.measure <= options.data.specMax)) {
                                    container.addClass('tip-green-background');
                                } else {
                                    container.addClass('tip-red-background');
                                }
                            } else {
								container.addClass('tip-yellow-background');
                            }
                        } else {
                            container.addClass('tip-yellow-background');
                        }
                    }
                }
            },
            {
                "alignment":    "center",
                "dataField":    'attribute',
                "caption":      lang.ATTRIBUTE,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.attribute;
                    if (options.data.measurementType != "A") {
                        container.addClass('readonly');
                    } else {
                        if (options.data.attribute == 'PASS') {
                            container.addClass('tip-green-background');
                        } else if (options.data.attribute == 'FAIL') {
                            container.addClass('tip-red-background');
                        } else {
                            container.addClass('tip-yellow-background');
                        }
                    }
                }
            },
            {
                "alignment": "center",
                "dataField": 'actionCode',
                "caption":   lang.ACTION,
            },
            {
                "alignment": "center",
                "dataField": 'findingCode',
                "caption":   lang.FINDING,
            },
            {
                "alignment":    "center",
                "dataField":    'skillLevel',
                "caption":      lang.SKILL_LEVEL,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment": "center",
                "dataField": 'beforeCal',
                "caption":   lang.BEFORE,
            },
            {
                "alignment": "center",
                "dataField": 'afterCal',
                "caption":   lang.AFTER,
            },
            {
                "alignment": "center",
                "dataField": 'operationStatus',
                "caption":   lang.CRITERIA_STATUS,
            },
            {
                "alignment": "center",
                "dataField": 'passFail',
                "caption":   lang.PASS_FAIL,
            },
            {
                "alignment":    "center",
                "dataField":    'measurementReq',
                "caption":      lang.MEASUREMENT_REQUIRED_FIELD,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'critRev',
                "caption":      lang.CRITERIA_REVISION,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'critType',
                "caption":      lang.CRITERIA_TYPE,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'revision',
                "caption":      lang.REVISION,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'componentPartNumber',
                "caption":      lang.COMPONENT_PART_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'negativeTolerance',
                "caption":      lang.NEGATIVE_TOLERANCE,
                "allowEditing": false,
                "cssClass":     'readonly',
                "cellTemplate": function ( container, options ) {
                    if (options.data.target != null && options.data.minimumDecimalPrecision != null) {
                        container[0].innerText = Number(options.data.negativeTolerance).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        container[0].innerText = options.data.negativeTolerance;
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'bilateralTolerance',
                "caption":      lang.BILETERAL_TOLERANCE,
                "allowEditing": false,
                "cssClass":     'readonly',
                "cellTemplate": function ( container, options ) {
                    if (options.data.target != null && options.data.minimumDecimalPrecision != null) {
                        container[0].innerText = Number(options.data.bilateralTolerance).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        container[0].innerText = options.data.bilateralTolerance;
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'positiveTolerance',
                "caption":      lang.POSITIVE_TOLERANCE,
                "allowEditing": false,
                "cssClass":     'readonly',
                "cellTemplate": function ( container, options ) {
                    if (options.data.target != null && options.data.minimumDecimalPrecision != null) {
                        container[0].innerText = Number(options.data.positiveTolerance).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        container[0].innerText = options.data.positiveTolerance;
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'gdtPrimary',
                "caption":      lang.GDT,
                "cellTemplate": function (cellElement, cellInfo) {
                    cellElement.append("<div>" + cellInfo.text + "</div>")
                        .css("font-family", "verisurfgdt");
                },
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'gdtDescription',
                "caption":      lang.GDT_DESC,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
            // {
            //     "alignment":    "center",
            //     "dataField":    '',
            //     "caption":      lang.COMPONENT_PART_NUMBER_DESCRIPTION,
            //     "allowEditing": false,
            //     "cssClass":     'readonly',
            // },
        ];
    }

    getGtToolUsageColumns(lang, $scope, $compile) {
        return [
            {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.GTSN,
                "dataField":    'gtsn'
            },
            {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.ASSET_NUMBER,
                "dataField":    'toolNum'
            },
            {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.CRITERIA_CODE,
                "dataField":    'critCode'
            },
            {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.CRITERIA_TYPE,
                "dataField":    'critType'
            },
            {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.RECORDED_BY,
                "dataField":    'loginid'
            },
            {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.DATE_RECORDED,
                "dataField":    'dateUsed',
                "dataType":     'datetime'
            },
            {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.BUSINESS_UNIT,
                "dataField":    'businessUnit'
            }
        ];
    }

    getGtCriteriaColumns(lang) {
        return [
            {
                "alignment":    "center",
                "dataField":    'critCode',
                "caption":      lang.CRITERIA_CODE,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'piece',
                "caption":      lang.PIECE,
                "allowEditing": true,
            },
            {
                "alignment":    "center",
                "dataField":    'critType',
                "caption":      lang.CRITERIA_TYPE,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'specMin',
                "caption":      lang.MIN,
                "allowEditing": false,
                "cssClass":     'readonly',
                "cellTemplate": function ( container, options ) {
                    if (options.data.specMin != null && options.data.minimumDecimalPrecision != null) {
                        container[0].innerText = Number(options.data.specMin).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        container[0].innerText = options.data.specMin;
                    }
                }
            },
            {
                "alignment":    "center",
                "dataField":    'critDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'minimumNumberToolsRequired',
                "caption":      lang.MINIMUM_NUMBER_OF_TOOL_REQUIRED,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'minimumDecimalPrecision',
                "caption":      lang.MINIMUM_DECIMAL_PRECISION,
                "allowEditing": false,
                "cssClass":     'readonly',
            }
        ];
    }

    validateToolNumber($q, toolNum, criteriaRow, toolUsage, skillsToEmpList, gageValidate) {
        var deferred = $q.defer();
        let validation = {};
        const dupExits = toolUsage.some(row => {
            return (row.toolNum === toolNum) && (row.critCode === criteriaRow.critCode) && (row.critSn === criteriaRow.critSN) && (row.critType === criteriaRow.critType);
        });

        if (dupExits) {
            validation.validated = false;
            validation.message = "ERROR: The Tool, " + toolNum + ", has already been entered for this criteria " + criteriaRow.critCode + ".";
            validation.askToContinue = false;
            validation.toolNumDesc = "";
            deferred.resolve(validation);
        } else {
            this.doToolValidation(toolNum, gageValidate).then(result => {
                deferred.resolve(result);
            });
        }
        return deferred.promise;
    }

    doToolValidation(toolNum, gageValidate) {
        //call server to validate tool and skill.
        return this.dataService.validateToolNumber(toolNum, gageValidate).then(result => {
            return { "validated": result.data.validated, "message": result.data.message, "askToContinue": result.data.askToContinue, "toolNumDesc": result.data.toolNumDesc };
        });
    }

    saveToolNumEntered(toolNum, currentCriteriaRow, gtsn, businessUnit, loginId, gtCritToolData, criteriaToolUsageData, isDeleting, usageSn) {
        // criteriaToolUsageData = gtCritToolData.filter(row => {
        //     return (row.critCode === currentCriteriaRow.critCode) && (row.critSn === currentCriteriaRow.critSN) && (row.critType === currentCriteriaRow.critType);
        // });
        //add tool to grid.
        let newTool = {
            "usageSn":             isDeleting ? usageSn : 0,
            "gtsn":                gtsn,
            "toolNum":             toolNum.toolNum,
            "toolNumDesc":         toolNum.toolNumDesc,
            "critCode":            currentCriteriaRow.critCode,
            "critType":            currentCriteriaRow.critType,
            "critSn":              currentCriteriaRow.critSN,
            "loginid":             loginId,
            "dateUsed":            null,
            "businessUnit":        businessUnit,
            "revision":            1,
            "reasonModified":      "I",
            "gtResultToolUsagePk": 0,
            "isDeleting":          isDeleting
        };
        $log.info('New Tool entered. ', newTool);
        //Save to database
        return this.saveTool(newTool).then(result => {
            if (result.gtToolUsage && !isDeleting) {
                gtCritToolData.push(result.gtToolUsage);
                criteriaToolUsageData.push(result.gtToolUsage);
            }
        });
    }

    saveTool(gtToolUsageRec) {
        return this.dataService.gtSaveTool(gtToolUsageRec).then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new GtProcessToolCriteriaService(dataService);
    }
}

GtProcessToolCriteriaService.factory.$inject = [ 'dataService' ];

export default GtProcessToolCriteriaService;
