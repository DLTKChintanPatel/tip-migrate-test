// LINT_TAG CD944A5A6A74148BCAA8946D9F27FB41A55F34CB32BEDB6744DECD2ED9E20268
'use strict';

class ReceivingInspectionCriteriaService {
    constructor(dataService, $q) {
        this.dataService = dataService;
        this.$q = $q;
    }

    getRiCriteriaList(params) {
        return this.dataService.getRiCriteriaList(params).then(result => result.data);
    }

    getRiInspectAuxData(params) {
        return this.dataService.getRiInspectAuxData(params).then(result => result.data);
    }

    findCommonCriteriaRiList(params) {
        return this.dataService.getCommonCriteriaListForRiProcess(params).then(result => result.data);
    }

    setInsertCommonCriteria(params) {
        return this.dataService.riAddCritToInspection(params).then(result => result.data);
    }

    riSaveToolUsage(params) {
        return this.dataService.riSaveToolUsage(params).then(result => result.data);
    }

    riAddBlankCriteria(params) {
        return this.dataService.riAddBlankCriteria(params).then(result => result.data);
    }

    listActionCodes(params) {
        return this.dataService.listActionCodes(params).then(result => result.data);
    }

    listFindingCodes(params) {
        return this.dataService.listFindingCodes(params).then(result => result.data);
    }

    riDeleteToolUsage(toolNum, criteriaToolUsageData, riToolUsageData) {
        let index = -1;
        for (let i = 0;
            (i < criteriaToolUsageData.length) && (index == -1); i++) {
            if (criteriaToolUsageData[i].toolNum === toolNum) {
                index = i;
            }
        }
        if (index > -1) {
            criteriaToolUsageData.splice(index, 1); //Delete tool from local array.
        }
        index = -1;
        for (let i = 0;
            (i < riToolUsageData.length) && (index == -1); i++) {
            if (riToolUsageData[i].toolNum === toolNum) {
                index = i;
            }
        }
        if (index > -1) {
            let currentPromise =  this.dataService.riDeleteToolUsage(riToolUsageData[index]).then(result => result.data); //Delete from database.
            riToolUsageData.splice(index, 1); //Delete tool from tool storage array.
            return currentPromise;
        }
        return new Promise((resolve, reject) => {
            resolve();
        });
    }

    riInspectionSave(params) {
        return this.dataService.riSaveRiCriteriaList(params).then(result => result.data);
    }

    riDeleteCriteria(params) {
        return this.dataService.riDeleteCriteria(params).then(result =>  result.data);
    }

    modifyBlankCriteria(params) {
        return this.dataService.modifyBlankCriteria(params).then(result =>  result.data);
    }

    riGetRiFirstArticle(params) {
        return this.dataService.riGetRiFirstArticle(params).then(result => result.data);
    }

    riAddCriteriaRow(params) {
        return this.dataService.riAddCriteriaRow(params).then(result => result.data);
    }

    riAddRemainingCriteriaRows(params) {
        return this.dataService.riAddRemainingCriteriaRows(params).then(result => result.data);
    }

    riDeleteCriteriaRow(params) {
        return this.dataService.riDeleteCriteriaRow(params).then(result => result.data);
    }

    getIpFaiDetailList(params) { // TODO:
        return new Promise((resolve, reject) => {
            resolve({
                "faiDetailList": []
            });
        });
    }

    // tool validation

    validateToolNumber(toolNum, criteriaRow, toolUsage, skillsToEmpList, gageValidate) {
        var deferred = this.$q.defer();
        let validation = {};
        const dupExits = toolUsage.some(row => {
            return (row.toolNum === toolNum) && (row.critCode === criteriaRow.critCode) && (row.critSn === criteriaRow.critSn) && (row.critType === criteriaRow.critType);
        });

        if (dupExits) {
            validation.validated = false;
            validation.message = "ERROR: The Asset Number, " + toolNum + ", has already been entered for this criteria " + criteriaRow.critCode + ".";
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
            return {
                "validated":     result.data.validated,
                "message":       result.data.message,
                "askToContinue": result.data.askToContinue,
                "toolNumDesc":   result.data.toolNumDesc
            };
        });
    }

    countRIResultRows(riResultPk, rows) {
        let count = 0;
        for (let i = 0; i < rows.length; i++) {
            if (rows[i].riResultPk == riResultPk) {
                count++;
            }
        }
        return count;
    }

    shouldShowPassFailQty(options, domain, thisScope) {
        let self = this;
        let showPassFailQty = true;
        if (options.data && options.data.sampleSize > 1
            && self.countRIResultRows(options.data.riResultPk, domain.RICriteriaListData) == options.data.sampleSize
            && ((options.data.measurementType == 'A' && thisScope.isNullOrEmptyString(options.data.attribute))
                || (options.data.measurementType == 'V' && thisScope.isNullOrEmptyString(options.data.measure)))) {
            showPassFailQty = false;
        }
        return showPassFailQty;
    }

    getListGridColumns(lang, riSetup, riRecord, domain, allowEdit, thisScope) {
        let self = this;
        let columns = [ {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'critCode',
            "caption":      lang.CRITERIA_CODE,
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'critDesc',
            "caption":      lang.DESCRIPTION,
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'sampleSize',
            "caption":      lang.SAMPLE_SIZE,
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'specMin',
            "caption":      lang.MIN_FOR_CRITERIA_COLUMN,
            "allowEditing": false,
            "cellTemplate": function ( container, options ) {
                if (options.data.specMin != null && options.data.minDecimalPrecision != null) {
                    container[0].innerText = Number(options.data.specMin).toFixed(options.data.minDecimalPrecision);
                } else {
                    container[0].innerText = options.data.specMin;
                }
            },
            "cssClass": 'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'measure',
            "dataType":     'string',
            "caption":      lang.VARIABLE_ACTUAL,
            "allowEditing": allowEdit,
            "cellTemplate": function (container, options) {
                if (!thisScope.isNullOrEmptyZeroAsNotNull(options.data.measure) && !thisScope.isNullOrEmptyZeroAsNotNull(options.data.minDecimalPrecision)) {
                    container.append(`${Number(options.data.measure).toFixed(options.data.minDecimalPrecision)} `);
                } else if (!thisScope.isNullOrEmptyZeroAsNotNull(options.data.measure)) {
                    container.append(`${options.data.measure}`);
                } else {
                    container.append(`${""} `);
                }
                if (options.data.measurementType == 'A') {
                    container.addClass('readonly');
                } else if (options.data.measurementType == 'V') {
                    if (options.data.toleranceType == 'P' && !thisScope.isNullOrEmptyString(options.data.charDimensionProperties)) {
                        container.append(thisScope.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openRecordMeasurementPopUp(${options.rowIndex})"></i>`)(thisScope.scope));
                    }
                    if (options.data.measure !== null && options.data.measure !== undefined) {
                        if (!options.data.isMeasurementFailed) {
                            container.addClass('tip-green-background');
                        } else {
                            container.addClass('tip-red-background');
                        }
                    }
                }
            }
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'specMax',
            "caption":      lang.MAX_FOR_CRITERIA_COLUMN,
            "allowEditing": false,
            "cellTemplate": function ( container, options ) {
                if (options.data.specMax != null && options.data.minDecimalPrecision != null) {
                    container[0].innerText = Number(options.data.specMax).toFixed(options.data.minDecimalPrecision);
                } else {
                    container[0].innerText = options.data.specMax;
                }
            },
            "cssClass": 'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'passQty',
            "caption":      lang.PASS_QUANTITY,
            "cellTemplate": function ( container, options ) {
                if (self.shouldShowPassFailQty(options, domain, thisScope)) {
                    container[0].innerText = options.data.passQty;
                } else {
                    container[0].innerText = '';
                }
                // if ( options.data.passQty > 0 ) {
                //     container.css( 'background-color', '#01FF33' );
                // }
            },
            "editorOptions": {
                "step": 0
            },
            "allowEditing": allowEdit
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'failQty',
            "caption":      lang.FAIL_QUANTITY,
            "cellTemplate": function ( container, options ) {
                if (self.shouldShowPassFailQty(options, domain, thisScope)) {
                    container[0].innerText = options.data.failQty;
                } else {
                    container[0].innerText = '';
                }
                // if ( options.data.failQty > 0 ) {
                //     container.css( 'background-color', 'red' );
                // }
            },
            "editorOptions": {
                "step": 0
            },
            "allowEditing": allowEdit
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'attribute',
            "caption":      lang.PASS_FAIL,
            "cellTemplate": function ( container, options ) {
                container[0].innerText = options.data.attribute;
                if ( options.data.measurementType != 'A' ) {
                    container.addClass('readonly');
                } else {
                    if (options.data.attribute == 'PASS') {
                        container.addClass('tip-green-background');
                    } else if (options.data.attribute == 'FAIL') {
                        container.addClass('tip-red-background');
                    }
                }
            },
            "allowEditing": allowEdit
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'defectCode',
            "caption":      lang.DEFECT_CODE,
            "visible":      (riSetup.allowDefectCode == 'T') ? true : false,
            "cellTemplate": function (container, options) {
                if (options.data && ((options.data.sampleSize > 1 && options.data.measurementType == 'A' && self.countRIResultRows(options.data.riResultPk, domain.RICriteriaListData) == 1 && options.data.failQty > 0) || options.data.isMeasurementFailed || (options.data.measurementType == 'A' && options.data.attribute == 'FAIL'))) {
                    container[0].innerText = options.data.defectCode ? thisScope.calculateCellValueForDefectCode(options.data.defectCode, options.data.businessUnit) : "";
                } else {
                    container[0].innerText = '';
                }
            },
            "allowEditing": allowEdit
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'operationStatus',
            "caption":      lang.CRITERIA_STATUS,
            // "cellTemplate": function (container, options) {
            //     if (options.data && ((options.data.sampleSize > 1 && options.data.measurementType == 'A' && self.countRIResultRows(options.data.riResultPk, domain.RICriteriaListData) == 1 && (options.data.passQty > 0 || options.data.failQty > 0)) || options.data.operationStatus == 'SOURCE' || options.data.attribute || (options.data.measure !== null && options.data.measure !== undefined))) {
            //         container[0].innerText = options.data.operationStatus ? options.data.operationStatus : "";
            //     } else {
            //         container[0].innerText = '';
            //     }
            // },
            "allowEditing": allowEdit
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'serialNum',
            "visible":      riRecord.isSerialized == 'T' ? true : false,
            "caption":      lang.SERIAL_NUMBER,
            "allowEditing": allowEdit
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'currentLevel',
            "caption":      lang.CURRENT_LEVEL,
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'inspectionLevel',
            "caption":      lang.INSPECTION_LEVEL,
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'planCode',
            "caption":      lang.METHOD,
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":          'center',
            "minWidth":           '100',
            "dataField":          'faiComplete',
            "caption":            lang.FAI_COMPLETE,
            // "visible":            (riSetup.activateFirstArticle == 'T') && (inspectionData.iitype == 'F') ? true : false,
            "calculateCellValue": (data) => {
                let cellValue = (data.faiComplete == 'T') ? true : false;
                return cellValue;
            },
            "allowEditing": allowEdit
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'aql',
            "caption":      lang.AQL,
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'rejectQty',
            "caption":      lang.C,
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'defectLocation',
            "caption":      lang.DEFECT_LOCATION,
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'classification',
            "caption":      lang.CLASSIFICATION_CODE,
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'childNcsn',
            "caption":      lang.NC_NUMBER,
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'ncStatus',
            "caption":      lang.NC_STATUS,
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'measurementReq',
            "caption":      lang.MEASUREMENT_REQUIRED,
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'skillLevel',
            "caption":      lang.SKILL_LEVEL,
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'componentPartNumber',
            "caption":      lang.COMPONENT_PART_NUMBER,
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'componentPartDesc',
            "caption":      lang.COMPONENT_PART_NUMBER_DESCRIPTION,
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'referenceLocation',
            "caption":      lang.REFERENCE_LOCATION,
            "allowEditing": allowEdit
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'loginId',
            "caption":      lang.REVISED_BY,
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'revisionDate',
            "caption":      lang.DATE_REVISED,
            "dataType":     'date',
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'critRev',
            "caption":      lang.REVISION,
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'critType',
            "caption":      lang.CRITERIA_TYPE,
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'originatingBusinessUnit',
            "caption":      lang.ORIGINATING_BUSINESS_UNIT,
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'piece',
            "caption":      lang.PIECE,
            "allowEditing": allowEdit
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'target',
            "caption":      lang.TARGET,
            "allowEditing": false,
            "cellTemplate": function ( container, options ) {
                if (options.data.target != null && options.data.minDecimalPrecision != null) {
                    container[0].innerText = Number(options.data.target).toFixed(options.data.minDecimalPrecision);
                } else {
                    container[0].innerText = options.data.target;
                }
            },
            "cssClass": 'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'units2',
            "caption":      lang.UOM,
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'minDecimalPrecision',
            "caption":      lang.MINIMUM_DECIMAL_PRECISION,
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'measurementType',
            "caption":      lang.AV_TYPE,
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'actionCode',
            "caption":      lang.ACTION,
            "allowEditing": allowEdit
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'findingCode',
            "caption":      lang.FINDING,
            "allowEditing": allowEdit
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'kCriterion',
            "caption":      lang.K_CRITERION,
            "cssClass":     'readonly',
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'fCriterion',
            "caption":      lang.F_CRITERION,
            "cssClass":     'readonly',
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'kQualityIndex',
            "caption":      lang.K_QUALITY_INDEX,
            "cssClass":     'readonly',
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "minWidth":     '100',
            "dataField":    'fValue',
            "caption":      lang.F_VALUE,
            "cssClass":     'readonly',
            "allowEditing": false
        },
        {
            "alignment":          'center',
            "minWidth":           '100',
            "dataField":          'critIs100PctRequired',
            "dataType":           'boolean',
            "caption":            lang.CRIT_IS_100_PCT_REQUIRED,
            "cssClass":           'readonly',
            "allowEditing":       false,
            "calculateCellValue": function (data) {
                let cellvalue = (data.critIs100PctRequired == 'T' || data.critIs100PctRequired == true) ? true : false;
                return cellvalue;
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
        },
        {
            "alignment":    'center',
            "dataField":    'negativeTolerance',
            "caption":      lang.NEGATIVE_TOLERANCE,
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'bilateralTolerance',
            "caption":      lang.BILETERAL_TOLERANCE,
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'positiveTolerance',
            "caption":      lang.POSITIVE_TOLERANCE,
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'toleranceType',
            "caption":      lang.TOLERANCE_CONTROL,
            "allowEditing": false,
            "cssClass":     'readonly'
        }
        ];
        return columns;
    }

    getRIToolUsageColumns(lang) {
        return [ {
            "alignment":    "center",
            "allowEditing": false,
            "caption":      lang.TOOL_NUMBER,
            "dataField":    'toolNum'
        }, {
            "alignment":    "center",
            "allowEditing": false,
            "caption":      lang.DESCRIPTION,
            "dataField":    'toolNumDesc'
        } ];
    }

    getRiFaiColumns(lang, $scope, $compile) {
        return [ {
            "alignment": "center",
            "dataField": 'partNumber',
            "caption":   lang.PART_NUMBER
        },
        {
            "alignment": "center",
            "dataField": 'partRevision',
            "caption":   lang.PART_REVISION
        },
        {
            "alignment": "center",
            "dataField": 'supersededPartNumber',
            "caption":   lang.SUPERSEDED_BY_PART_NUMBER
        },
        {
            "alignment": "center",
            "dataField": 'supersededPartRevision',
            "caption":   lang.SUPERSEDED_BY_PART_REVISION
        },
        {
            "alignment": "center", //Reactivate first article
            "dataField": 'operationCode',
            "caption":   lang.OPERATION_CODE
        },
        {
            "alignment": "center",
            "dataField": 'firstDate',
            "dataType":  'date',
            "caption":   lang.DATE_OF_FIRST_ARTICLE_INSPECTION
        },
        {
            "alignment": "center",
            "dataField": 'reasonForReactivation',
            "caption":   lang.REASON_FOR_REACTIVATE
        },
        {
            "alignment": "center",
            "dataField": 'revision',
            "caption":   lang.REVISION
        },
        {
            "alignment":    "center",
            "dataField":    'whoModified',
            "caption":      lang.REVISED_BY,
            "cellTemplate": (container, options) => {
                if (options.data.whoModified) {
                    container.append(`${options.data.whoModified} `);
                    container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownRevisedBy(${options.rowIndex})"></i>`)(this.$scope));
                }
            }
        },
        {
            "alignment": "center",
            "dataField": 'partType',
            "caption":   lang.PART_TYPE
        },
        {
            "alignment": "center",
            "dataField": 'faiType',
            "caption":   lang.FAI_TYPE
        },
        {
            "alignment": "center",
            "dataField": 'reason',
            "caption":   lang.REASON_FOR_PARTIAL
        },
        {
            "alignment": "center",
            "dataField": 'serialNum',
            "caption":   lang.SERIAL_NUMBER
        },
        {
            "alignment":    "center",
            "dataField":    'reviewedBy',
            "caption":      lang.REVIEWED_BY,
            "cellTemplate": (container, options) => {
                if (options.data.reviewedBy) {
                    container.append(`${options.data.reviewedBy} `);
                    container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownReviewedBy(${options.rowIndex})"></i>`)(this.$scope));
                }
            }
        },
        {
            "alignment": "center",
            "dataField": 'reviewDate',
            "caption":   lang.REVIEWED_DATE
        },
        {
            "alignment": "center",
            "dataField": 'poNumber',
            "caption":   lang.PO_NUMBER
        },
        {
            "alignment": "center",
            "dataField": 'ipsn',
            "caption":   lang.SEQUENCE_NUMBER
        },
        {
            "alignment": "center",
            "dataField": 'faiComplete',
            "caption":   lang.FIRST_ARTICLE_INSPECTION_COMPLETE
        },
        {
            "alignment":    "center",
            "dataField":    'completedBy',
            "caption":      lang.COMPLETED_BY,
            "cellTemplate": (container, options) => {
                if (options.data.completedBy) {
                    container.append(`${options.data.completedBy} `);
                    container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownCompletedBy(${options.rowIndex})"></i>`)(this.$scope));
                }
            }
        },
        {
            "alignment": "center",
            "dataField": 'dateCompleted',
            "dataType":  'date',
            "caption":   lang.DATE_COMPLETED
        },
        {
            "alignment": "center",
            "dataField": 'hardCopy',
            "caption":   lang.HARD_COPY_PRINTOUT_ON_FILE
        },
        {
            "alignment": "center",
            "dataField": 'designChange',
            "caption":   lang.DESIGN_CHANGE
        },
        {
            "alignment": "center",
            "dataField": 'configEffectiveDate',
            "dataType":  'date',
            "caption":   lang.CONFIGURATION_EFFECTIVE_DATE
        },
        {
            "alignment": "center",
            "dataField": 'mfgSources',
            "caption":   lang.MANUFACTURING_SOURCES
        },
        {
            "alignment": "center",
            "dataField": 'mfgProcesses',
            "caption":   lang.MANUFACTURING_PROCESSES
        },
        {
            "alignment": "center",
            "dataField": 'mfgInspMethods',
            "caption":   lang.MANUFACTURING_INSPECTION_METHODS
        },
        {
            "alignment": "center",
            "dataField": 'mfgLocation',
            "caption":   lang.MANUFACTURING_LOCATION
        },
        {
            "alignment": "center",
            "dataField": 'toolingMaterials',
            "caption":   lang.TOOLING_MATERIALS
        },
        {
            "alignment": "center",
            "dataField": 'naturalManMadeEvent',
            "caption":   lang.NATURAL_MAN_MADE_EVENT
        },
        {
            "alignment": "center",
            "dataField": 'productionLapse',
            "caption":   lang.PRODUCTION_LAPSE
        },
        {
            "alignment": "center",
            "dataField": 'faiOther',
            "caption":   lang.OTHER
        },
        {
            "alignment": "center",
            "dataField": 'customerApprovalReq',
            "caption":   lang.CUSTOMER_APPROVAL_REQUIRED
        },
        {
            "alignment": "center",
            "dataField": 'customerEngEval',
            "caption":   lang.CUSTOMER_ENGINEERING_EVALUATION
        },
        {
            "alignment": "center",
            "dataField": 'customerOversightReq',
            "caption":   lang.CUSTOMER_OVERSIGHT_REQUIRED
        },
        ];
    }

    dateToFrmtDateDetailed(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring(0, pad.length - str.length) + str;
            let amOrPm = hours >= 12 ? ' pm' : ' am';

            let frmtDate = (month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds + amOrPm);
            return frmtDate;
        } else {
            return null;
        }
    }

    getRiCustomDataCalcRunTimeData(params) {
        return this.dataService.getRiCustomDataCalcRunTimeData( params ).then(result => result.data);
    }

    saveRiNumCustomDataCalcHist(params) {
        return this.dataService.saveRiNumCustomDataCalcHist(params).then(result => result.data);
    }

    static factory(dataService, $q) {
        return new ReceivingInspectionCriteriaService(dataService, $q);
    }
}

ReceivingInspectionCriteriaService.factory.$inject = [ 'dataService', '$q' ];
export default ReceivingInspectionCriteriaService;
