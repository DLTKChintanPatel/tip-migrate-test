// LINT_TAG C2C7D68C4D2BFD927C4B738B2F9ECD6746DA8F455AEB4F9B56E245307DC5DE6A
'use strict';
import $log from 'hlog';
import { Injectable } from "@angular/core";
import {IpFaiDetaillistRequestDTO} from "../../../common/dataservice/dto/ipFaiDetaillistRequestDTO.model";
import {map} from "rxjs/operators";
import {AngularDataService} from "../../../common/dataservice/angularDataService.service";
import {AttachmentRequestDTO} from "../../../common/dataservice/dto/attachmentRequestDTO.model";
import {MemoRequestDTO} from "../../../common/dataservice/dto/memoRequestDTO.model";
import {InsertCommonCriteriaRequestDTO} from "../../../common/dataservice/dto/insertCommonCriteriaRequestDTO.model";
import {DeleteInspectionRowRequestDTO} from "../../../common/dataservice/dto/deleteInspectionRowRequestDTO.model";
import {ActionCodeListRequestDTO} from "../../../common/dataservice/dto/actionCodeListRequestDTO.model";
import {FindingCodeListRequestDTO} from "../../../common/dataservice/dto/findingCodeListRequestDTO.model";
import {firstValueFrom} from "../../../utils/observableUtils";
import {IpToolUsageDTO} from "../../../common/dataservice/dto/ipToolUsageDTO.model";
import {SaveInspectionRowRequestDTO} from "../../../common/dataservice/dto/saveInspectionRowRequestDTO.model";
import {SingleCommonCriteriaLookupRequestDTO} from "../../../common/dataservice/dto/singleCommonCriteriaLookupRequestDTO.model";
import {AddCommonCriteriaRequestDTO} from "../../../common/dataservice/dto/addCommonCriteriaRequestDTO.model";
import {FindFormIpCommonCriteriaRequestDTO} from "../../../common/dataservice/dto/findFormIpCommonCriteriaRequestDTO.model";
import {GetCustomDataCalcRunTimeDataRequestDTO} from "../../../common/dataservice/dto/getCustomDataCalcRunTimeDataRequestDTO.model";
import {SaveIpNumCustDataCalcHistRequestDTO} from "../../../common/dataservice/dto/saveIpNumCustDataCalcHistRequestDTO.model";
import {IpBlankCritRequestDTO} from "../../../common/dataservice/dto/ipBlankCritRequestDTO.model";
@Injectable({
    providedIn: 'root',
})
export  class ipInspectInspectService {
    constructor ( public angularDataService: AngularDataService) {}



    getIpFaiDetailList(params: IpFaiDetaillistRequestDTO) {
        return this.angularDataService.getIpFaiDetailList(params).pipe(
            map(response => response.body)
        );
    }



    getIpMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemoText(params).pipe(
            map(response => response.body)
        );
    }



    getAttachment(params: AttachmentRequestDTO) {
        return this.angularDataService.getAttachment(params).pipe(
            map(response => response.body)
        );
    }

    // getMemoHistText(params) {
    //     return this.dataService.getMemoHistText(params).then(data => data.data);
    // }

    getMemoHistText(params: MemoRequestDTO) {
        return this.angularDataService.getMemoHistText(params).pipe(
            map(response => response.body)
        );
    }

    // ipInsertCommonCriteria(params) {
    //     return this.dataService.ipInsertCommonCriteria(params).then(data => data.data);
    // }

    ipInsertCommonCriteria(params: InsertCommonCriteriaRequestDTO) {
        return this.angularDataService.ipInsertCommonCriteria(params).pipe(
            map(response => response.body)
        );
    }

    // ipDeleteCriteria(params) {
    //     return this.dataService.ipDeleteCriteria(params).then(data => data.data);
    // }

    ipDeleteCriteria(params: DeleteInspectionRowRequestDTO) {
        return this.angularDataService.ipDeleteCriteria(params).pipe(
            map(response => response.body)
        );
    }


    // listActionCodes(params) {  //implemented
    //     return this.dataService.listActionCodes(params).then(result => result.data);
    // }

    listActionCodes(params: ActionCodeListRequestDTO) {
        return this.angularDataService.listActionCodes(params).pipe(
            map(response => response.body)
        );
    }

    // listFindingCodes(params) { // implemented
    //     return this.dataService.listFindingCodes(params).then(result => result.data);
    // }


    listFindingCodes(params: FindingCodeListRequestDTO) {
        return this.angularDataService.getFindingCodeList(params).pipe(
            map(response => response.body)
        );
    }

    //TODO: Need migration check
    // validateToolNumber(toolNum, criteriaRow, toolUsage, skillsToEmpList, gageValidate, lang) {
    //     var deferred = this.$q.defer();
    //     let validation = {};
    //     const dupExits = toolUsage.some(row => {
    //         return (row.toolNum === toolNum) && (row.critCode === criteriaRow.critCode) && (row.critSn === criteriaRow.critSN) && (row.critType === criteriaRow.critType);
    //     });

    //     if (dupExits) {
    //         validation.validated = false;
    //         let message = lang.TOOL_ALREADY_ENTERED_ERROR;
    //         message = message.replace("%1%", toolNum);
    //         message = message.replace("%2%", criteriaRow.critCode);
    //         validation.message = message;
    //         validation.askToContinue = false;
    //         validation.toolNumDesc = "";
    //         deferred.resolve(validation);
    //     } else {
    //         this.doToolValidation(toolNum, gageValidate, lang).then(result => {
    //             deferred.resolve(result);
    //         });
    //     }
    //     return deferred.promise;
    // }

    // doToolValidation(toolNum, gageValidate, lang) {
    //     //have to check later(arman)
    //     return firstValueFrom( this.angularDataService.validateToolNumber(toolNum, gageValidate)).then( result => {
    //         let message = lang[result.data.message] ? lang[result.data.message] : result.data.message;
    //         return { "validated": result.data.validated, "message": message, "askToContinue": result.data.askToContinue, "toolNumDesc": result.data.toolNumDesc };
    //     });
    // }

    saveToolNumEntered(toolNum, currentCriteriaRow, ipsn, businessUnit, loginId, ipToolUsageData, criteriaToolUsageData) {
        //add tool to grid.
        let newTool: IpToolUsageDTO = {
            "usageSn":             0,
            "ipsn":                ipsn,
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
            "ipResultToolUsagePk": 0
        };
        $log.info('New Tool entered. ', newTool);
        //Save to database
        return this.saveTool(newTool).subscribe(result => {
            if (result.ipToolUsage) {
                ipToolUsageData.push(result.ipToolUsage);
                criteriaToolUsageData.push(result.ipToolUsage);
            }
        });
    }
    // saveTool(ipToolUsageRec) {
    //     return this.dataService.ipSaveTool(ipToolUsageRec).then(result => result.data);
    // }

    saveTool(params: IpToolUsageDTO) {
        return this.angularDataService.ipSaveTool(params).pipe(
            map(response => response.body)
        );
    }


    deleteTool(toolNum, criteriaToolUsageData, ipToolUsageData) {
        let index = -1;
        for (let i = 0; (i < criteriaToolUsageData.length) && (index == -1); i++) {
            if (criteriaToolUsageData[i].toolNum === toolNum) {
                index = i;
            }
        }
        if (index > -1) {
            criteriaToolUsageData.splice(index, 1); //Delete tool from local array.
        }
        index = -1;
        for (let i = 0; (i < ipToolUsageData.length) && (index == -1); i++) {
            if (ipToolUsageData[i].toolNum === toolNum) {
                index = i;
            }
        }
        if (index > -1) {
            //this.dataService.ipDeleteTool(ipToolUsageData[index]); //Delete from database.
            this.angularDataService.ipDeleteTool(ipToolUsageData[index]).pipe(
                map(response => response.body)
            );
            ipToolUsageData.splice(index, 1); //Delete tool from tool storage array.
        }
    }

    getIpFaiColumns(lang, $scope, $compile) {
        return [
            {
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
            // {
            //     alignment: "center", //workOrder
            //     dataField: '',
            //     caption: lang.
            // },
            {
                "alignment": "center", //Reactivate first article
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            // {
            //     alignment: "center",//FactoryCode
            //     dataField: '',
            //     caption: lang.
            // },
            {
                "alignment": "center",
                "dataField": 'firstDate',
                "dataType":  'date',
                "caption":   lang.DATE_OF_FIRST_ARTICLE_INSPECTION
            },
            // {
            //     alignment: "center",//REACTIVATE FIRST ARTICLE INSPECTION CHECK
            //     dataField: '',
            //     caption: lang.
            // },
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
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownRevisedBy(${options.rowIndex})"></i>`)($scope));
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
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownReviewedBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
            },
            {
                "alignment": "center",
                "dataField": 'reviewDate',
                "caption":   lang.REVIEWED_DATE
            },
            // {
            //     alignment: "center", //FAI_SUPPLIER_CODE
            //     dataField: '',
            //     caption: lang.
            // },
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
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownCompletedBy(${options.rowIndex})"></i>`)($scope));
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

    getIpToolUsageColumns(lang, $scope, $compile) {
        return [
            {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.TOOL_NUMBER,
                "dataField":    'toolNum'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.DESCRIPTION,
                "dataField":    'toolNumDesc'
            }
        ];
    }

    getIpInspectInspectionColumns(lang, ipType, ipRec, ipPwadmin, $scope, $compile, thisScope) {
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
                "dataField":    'critDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'serialNumber',
                "caption":      lang.SERIAL_NUMBER,
                "visible":      ipRec.isSerialized == 'T' ? true : false,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.serialNumber ? options.data.serialNumber : "";
                }
            },
            {
                "alignment": "center",
                "dataField": 'piece',
                "caption":   lang.PIECE,
                //allowEditing: false,
                //cssClass: 'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'measure',
                "dataType":     'string',
                "caption":      lang.VARIABLE_ACTUAL,
                "cellTemplate": function (container, options) {
                    if (options.data.measure) {
                        container.append(`${options.data.measure} `);
                    } else {
                        container.append(`${""} `);
                    }
                    if (options.data.measurementType == 'A') {
                        container.addClass('readonly');
                    } else if (options.data.measurementType == 'V') {
                        if (options.data.toleranceType == 'P' && !thisScope.isNullOrEmptyString(options.data.charDimProperties)) {
                            container.append($compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openRecordMeasurementPopUp(${options.rowIndex})"></i>`)($scope));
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
                "alignment":    "center",
                "dataField":    'attribute',
                "caption":      lang.PASS_FAIL,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.attribute;
                    if (options.data.attribute == 'PASS') {
                        container.addClass('tip-green-background');
                    } else if (options.data.attribute == 'FAIL') {
                        container.addClass('tip-red-background');
                    }
                }
            },
            {
                "alignment":          "center",
                "dataField":          'faiComplete',
                "caption":            lang.FAI_COMPLETE,
                "visible":            ( ipType && ipType.activateFaiButton && ipType.activateFaiButton == 'T' && ipType.faiProcessType == 'A') ? true : false,
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": function (rdata) {
                    let isCritPassed = false;
                    let isCritFailedOrPassValEmpty = false;

                    if (rdata.measurementType == 'A') {
                        isCritPassed = rdata.attribute == 'PASS';
                        isCritFailedOrPassValEmpty = rdata.attribute == 'FAIL' || !rdata.attribute;
                    } else if (rdata.measurementType == 'V') {
                        let isVariableActualPopulated = rdata.measure !== null && rdata.measure !== undefined;
                        isCritPassed = isVariableActualPopulated && !rdata.isMeasurementFailed;
                        isCritFailedOrPassValEmpty = (isVariableActualPopulated && rdata.isMeasurementFailed) || !isVariableActualPopulated;
                    }

                    if ((ipType.defPassCritFaiComplete === 'T' && isCritPassed)
                        || (ipType.prevFailCritFaiComplete === 'T' && isCritFailedOrPassValEmpty)
                        || ipPwadmin.allowCheckFaiRecComplete == 'F') {
                        this.allowEditing = false;
                        this.cssClass = 'readonly';
                        if (isCritPassed) {
                            rdata.faiComplete = 'T';
                        } else {
                            rdata.faiComplete = 'F';
                        }
                    } else {
                        this.allowEditing = true;
                        this.cssClass = '';
                    }
                    let cellvalue = (rdata.faiComplete == 'T' || rdata.faiComplete == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment":    "center",
                "dataField":    'sampleSize',
                "caption":      lang.SAMPLE_SIZE,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'specMin',
                "caption":      lang.MIN,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'specMax',
                "caption":      lang.MAX,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'target',
                "caption":      lang.TARGET,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'passQty',
                "caption":      lang.PASS_QUANTITY,
                "allowEditing": true,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.passQty;
                    // if (options.data.passQty > 0) {
                    //     container.css('background-color', '#01FF33');
                    // }
                }
            },
            {
                "alignment":    "center",
                "dataField":    'failQty',
                "allowEditing": true,
                "caption":      lang.FAIL_QUANTITY,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.failQty;
                    // if (options.data.failQty > 0) {
                    //     container.css('background-color', 'red');
                    // }
                }
            },
            {
                "alignment": "center",
                "dataField": 'operationStatus',
                "caption":   lang.CRITERIA_STATUS,
                // "cellTemplate": function (container, options) {
                //     if (options.data && (options.data.attribute || options.data.dataCollection || options.data.dateCapture || (options.data.measure !== null && options.data.measure !== undefined))) {
                //         container[0].innerText = options.data.operationStatus ? options.data.operationStatus : "";
                //     } else {
                //         container[0].innerText = '';
                //     }
                // }
            },
            {
                "id":           'defectCode',
                "alignment":    "center",
                "dataField":    'defectCode',
                "caption":      lang.DEFECT_CODE,
                "visible":      (ipType.allowDefectCode == 'T') ? true : false,
                "allowEditing": (ipType.allowDefectCode == "T") ? true : false,
                "cellTemplate": (container, options) => {
                    if (options.data && (options.data.isMeasurementFailed || (options.data.measurementType == 'A' && options.data.attribute == 'FAIL'))) {
                        container[0].innerText = options.data.defectCode ? thisScope.calculateCellValueForDefectCode(options.data.defectCode, options.data.businessUnit) : "";
                    } else {
                        container[0].innerText = '';
                    }
                }
            },
            {
                "id":           'dataCollection',
                "alignment":    'center',
                "dataField":    'dataCollection',
                "caption":      lang.DATA_COLLECTION,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.dataCollection;
                    if (options.data.measurementType == 'V'
                            && options.data.toleranceType == 'A'
                            && options.data.validateAlphanumVal == 'T'
                            && options.data.dataCollection
                            && options.data.alphaNumericTarget
                            && options.data.dataCollection != options.data.alphaNumericTarget) {
                        container.addClass('tip-red-background');
                    }
                }
            },
            {
                "id":        'dateCapture',
                "alignment": 'center',
                "dataField": 'dateCapture',
                "dataType":  'date',
                "caption":   lang.DATE_CAPTURE
            },
            // {
            //     alignment: "center",
            //     dataField: '',
            //     caption: lang.CAUSE_CODE,
            //     visible: ( ipType.allowCauseCode == 'T') ? true : false,
            // },
            {
                "alignment":    "center",
                "dataField":    'defectLocation',
                "caption":      lang.DEFECT_LOCATION,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'classification',
                "caption":      lang.CLASSIFICATION_CODE,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'skillLevel',
                "caption":      lang.SKILL_LEVEL,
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
                "minWidth":     '100',
                "dataField":    'units2',
                "caption":      lang.UOM,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "minWidth":     '100',
                "dataField":    'minimumDecimalPrecision',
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
            }
        ];
    }

    // ipInspectionSave(request) {
    //     return this.dataService.ipInspectionSave(request).then(result => result.data);
    // }

    ipInspectionSave(request: SaveInspectionRowRequestDTO) {
        this.angularDataService.ipInspectionSave(request).pipe(
            map(response => response.body)
        );
    }

    getSingleCommonCriteriaLookup(params: SingleCommonCriteriaLookupRequestDTO) {
        //return this.dataService.getSingleCommonCriteriaLookup(params).then(result => result.data);
        this.angularDataService.getSingleCommonCriteriaLookup(params).pipe(
            map(response => response.body)
        );
    }

    setInsertCommonCriteria(params: InsertCommonCriteriaRequestDTO) {
       // return this.dataService.setInsertCommonCriteria(params).then(result => result.data);
        this.angularDataService.setInsertCommonCriteria(params).pipe(
            map(response => response.body)
        );
    }

    addIpCommonCriteria(params: AddCommonCriteriaRequestDTO) {
       // return this.dataService.addIpCommonCriteria(params).then(result => result.data);
        this.angularDataService.addIpCommonCriteria(params).pipe(
            map(response => response.body)
        );
    }

    findCommonCriteriaIpList(params: FindFormIpCommonCriteriaRequestDTO) {
        //return this.dataService.findCommonCriteriaIpList(params).then(result => result.data);
        this.angularDataService.findCommonCriteriaIpList(params);
    }

    getCustomDataCalcRunTimeData(params: GetCustomDataCalcRunTimeDataRequestDTO) {
        //return this.dataService.getCustomDataCalcRunTimeData( params ).then(result => result.data);
        this.angularDataService.getCustomDataCalcRunTimeData(params).pipe(
            map(response => response.body)
        );
    }

    saveIpNumCustomDataCalcHist(params: SaveIpNumCustDataCalcHistRequestDTO) {
        //return this.dataService.saveIpNumCustomDataCalcHist(params).then(result => result.data);
        this.angularDataService.saveIpNumCustomDataCalcHist(params).pipe(
            map(response => response.body)
        );
    }

    modifyBlankIpCriteria(params: IpBlankCritRequestDTO) {
        //return this.dataService.modifyBlankIpCriteria(params).then(result => result.data);
        this.angularDataService.modifyBlankIpCriteria(params).pipe(
            map(response => response.body)
        );
    }

}

