import { Injectable } from "@angular/core";
import {IpFaiDetaillistRequestDTO} from "src/sm_client/app/common/dataservice/dto/ipFaiDetaillistRequestDTO.model";
import {map} from "rxjs/operators";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {AttachmentRequestDTO} from "src/sm_client/app/common/dataservice/dto/attachmentRequestDTO.model";
import {MemoRequestDTO} from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import {InsertCommonCriteriaRequestDTO} from "src/sm_client/app/common/dataservice/dto/insertCommonCriteriaRequestDTO.model";
import {DeleteInspectionRowRequestDTO} from "src/sm_client/app/common/dataservice/dto/deleteInspectionRowRequestDTO.model";
import {ActionCodeListRequestDTO} from "src/sm_client/app/common/dataservice/dto/actionCodeListRequestDTO.model";
import {FindingCodeListRequestDTO} from "src/sm_client/app/common/dataservice/dto/findingCodeListRequestDTO.model";
import {firstValueFrom} from "../../../utils/observableUtils";
import {IpToolUsageDTO} from "src/sm_client/app/common/dataservice/dto/ipToolUsageDTO.model";
import {SaveInspectionRowRequestDTO} from "src/sm_client/app/common/dataservice/dto/saveInspectionRowRequestDTO.model";
import {SingleCommonCriteriaLookupRequestDTO} from "src/sm_client/app/common/dataservice/dto/singleCommonCriteriaLookupRequestDTO.model";
import {AddCommonCriteriaRequestDTO} from "src/sm_client/app/common/dataservice/dto/addCommonCriteriaRequestDTO.model";
import {FindFormIpCommonCriteriaRequestDTO} from "src/sm_client/app/common/dataservice/dto/findFormIpCommonCriteriaRequestDTO.model";
import {GetCustomDataCalcRunTimeDataRequestDTO} from "src/sm_client/app/common/dataservice/dto/getCustomDataCalcRunTimeDataRequestDTO.model";
import {SaveIpNumCustDataCalcHistRequestDTO} from "src/sm_client/app/common/dataservice/dto/saveIpNumCustDataCalcHistRequestDTO.model";
import {IpBlankCritRequestDTO} from "src/sm_client/app/common/dataservice/dto/ipBlankCritRequestDTO.model";
import * as lodash from 'lodash';
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { formatNumberValue } from "src/sm_client/app/utils/numberUtils";
import { isNullOrUndefined } from "src/sm_client/app/utils/objectUtils";
import { IpInspectInspect } from "./ipInspectInspect.component";

@Injectable({
    providedIn: "root"
})
export  class IpInspectInspectService {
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

    getAdhocAttachment(params: AttachmentRequestDTO) {
        return this.angularDataService.getAdhocAttachment(params).pipe(
            map(response => response.body)
        );
    }

    getMemoHistText(params: MemoRequestDTO) {
        return this.angularDataService.getMemoHistText(params).pipe(
            map(response => response.body)
        );
    }

    ipDeleteCriteria(params: DeleteInspectionRowRequestDTO) {
        return this.angularDataService.ipDeleteCriteria(params).pipe(
            map(response => response.body)
        );
    }

    listActionCodes(params: ActionCodeListRequestDTO) {
        return this.angularDataService.listActionCodes(params).pipe(
            map(response => response.body)
        );
    }

    listFindingCodes(params: FindingCodeListRequestDTO) {
        return this.angularDataService.getFindingCodeList(params).pipe(
            map(response => response.body)
        );
    }

    validateToolNumber(toolNum, criteriaRow, toolUsage, skillsToEmpList, gageValidate, lang) {
        let validation: any = {};
        const dupExits = toolUsage.some(row => {
            return (row.toolNum === toolNum) && (row.critCode === criteriaRow.critCode) && (row.critSn === criteriaRow.critSN) && (row.critType === criteriaRow.critType);
        });
        return new Promise<any>((resolve) => {
            if (dupExits) {
                validation.validated = false;
                let message = lang.TOOL_ALREADY_ENTERED_ERROR;
                message = message.replace("%1%", toolNum);
                message = message.replace("%2%", criteriaRow.critCode);
                validation.message = message;
                validation.askToContinue = false;
                validation.toolNumDesc = "";
                resolve(validation);
            } else {
                this.doToolValidation(toolNum, gageValidate, lang).then(result => {
                    resolve(result);
                });
            }
        });
    }

    doToolValidation(toolNum, gageValidate, lang) {
        return firstValueFrom( this.angularDataService.validateToolNumber(toolNum, gageValidate)).then( response => {
            let result = response.body;
            let message = lang[result.message] ? lang[result.message] : result.message;
            return { "validated": result.validated, "message": message, "askToContinue": result.askToContinue, "toolNumDesc": result.toolNumDesc };
        });
    }

    saveToolNumEntered(toolNum, currentCriteriaRow, ipsn, businessUnit, loginId, ipToolUsageData, criteriaToolUsageData) {
        //add tool to grid.
        let newTool:IpToolUsageDTO  = {
            "usageSn":             0,
            "ipsn":                ipsn,
            "toolNum":             toolNum.toolNum,
            "toolNumDesc":         toolNum.toolNumDesc,
            "critCode":            currentCriteriaRow.critCode,
            "critType":            currentCriteriaRow.critType,
            "critSn":              currentCriteriaRow.critSN,
            "loginid":             loginId,
            "businessUnit":        businessUnit,
            "revision":            1,
            "reasonModified":      "I",
            "ipResultToolUsagePk": 0
        };
        //Save to database
        return this.saveTool(newTool).subscribe(result => {
            if (result.ipToolUsage) {
                ipToolUsageData.push(result.ipToolUsage);
                criteriaToolUsageData.push(result.ipToolUsage);
            }
        });
    }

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
            this.angularDataService.ipDeleteTool(ipToolUsageData[index]).pipe(
                map(response => response.body)
            );
            ipToolUsageData.splice(index, 1); //Delete tool from tool storage array.
        }
    }

    getIpFaiColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn>  = [
            {
				"id":	'ipInspectInspectGrid1',
                "alignment": "center",
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"]
            },
            {
				"id":	'ipInspectInspectGrid2',
                "alignment": "center",
                "dataField": 'partRevision',
                "caption":   lang["PART_REVISION"]
            },
            {
				"id":	'ipInspectInspectGrid3',
                "alignment": "center",
                "dataField": 'supersededPartNumber',
                "caption":   lang["SUPERSEDED_BY_PART_NUMBER"]
            },
            {
				"id":	'ipInspectInspectGrid4',
                "alignment": "center",
                "dataField": 'supersededPartRevision',
                "caption":   lang["SUPERSEDED_BY_PART_REVISION"]
            },
            {
				"id":	'ipInspectInspectGrid5',
                "alignment": "center", //Reactivate first article
                "dataField": 'operationCode',
                "caption":   lang["OPERATION_CODE"]
            },
            {
				"id":	'ipInspectInspectGrid6',
                "alignment": "center",
                "dataField": 'firstDate',
                "dataType":  'date',
                "caption":   lang["DATE_OF_FIRST_ARTICLE_INSPECTION"]
            },
            {
				"id":	'ipInspectInspectGrid7',
                "alignment": "center",
                "dataField": 'reasonForReactivation',
                "caption":   lang["REASON_FOR_REACTIVATE"]
            },
            {
				"id":	'ipInspectInspectGrid8',
                "alignment": "center",
                "dataField": 'revision',
                "caption":   lang["REVISION"]
            },
            {
				"id":	'ipInspectInspectGrid9',
                "alignment":    "center",
                "dataField":    'whoModified',
                "caption":      lang["REVISED_BY"],
                "cellTemplate": "revisedByViewTemplate"
            },
            {
				"id":	'ipInspectInspectGrid10',
                "alignment": "center",
                "dataField": 'partType',
                "caption":   lang["PART_TYPE"]
            },
            {
				"id":	'ipInspectInspectGrid11',
                "alignment": "center",
                "dataField": 'faiType',
                "caption":   lang["FAI_TYPE"]
            },
            {
				"id":	'ipInspectInspectGrid12',
                "alignment": "center",
                "dataField": 'reason',
                "caption":   lang["FAI_FULL_PARTIAL_REASON"]
            },
            {
				"id":	'ipInspectInspectGrid13',
                "alignment": "center",
                "dataField": 'serialNum',
                "caption":   lang["SERIAL_NUMBER"]
            },
            {
				"id":	'ipInspectInspectGrid14',
                "alignment":    "center",
                "dataField":    'reviewedBy',
                "caption":      lang["REVIEWED_BY"],
                "cellTemplate": "reviewedByViewTemplate"
            },
            {
				"id":	'ipInspectInspectGrid15',
                "alignment": "center",
                "dataField": 'reviewDate',
                "caption":   lang["REVIEWED_DATE"]
            },
            {
				"id":	'ipInspectInspectGrid16',
                "alignment": "center",
                "dataField": 'poNumber',
                "caption":   lang["PO_NUMBER"]
            },
            {
				"id":	'ipInspectInspectGrid17',
                "alignment": "center",
                "dataField": 'ipsn',
                "caption":   lang["FAI_IDENTIFIER"]
            },
            {
				"id":	'ipInspectInspectGrid18',
                "alignment": "center",
                "dataField": 'faiComplete',
                "caption":   lang["FIRST_ARTICLE_INSPECTION_COMPLETE"]
            },
            {
				"id":	'ipInspectInspectGrid19',
                "alignment":    "center",
                "dataField":    'completedBy',
                "caption":      lang["COMPLETED_BY"],
                "cellTemplate": "completedByViewTemplate"
            },
            {
				"id":	'ipInspectInspectGrid20',
                "alignment": "center",
                "dataField": 'dateCompleted',
                "dataType":  'date',
                "caption":   lang["DATE_COMPLETED"]
            },
            {
				"id":	'ipInspectInspectGrid21',
                "alignment": "center",
                "dataField": 'hardCopy',
                "caption":   lang["HARD_COPY_PRINTOUT_ON_FILE"]
            },
            {
				"id":	'ipInspectInspectGrid22',
                "alignment": "center",
                "dataField": 'designChange',
                "caption":   lang["DESIGN_CHANGE"]
            },
            {
				"id":	'ipInspectInspectGrid23',
                "alignment": "center",
                "dataField": 'configEffectiveDate',
                "caption":   lang["CONFIGURATION_EFFECTIVE_DATE"]
            },
            {
				"id":	'ipInspectInspectGrid24',
                "alignment": "center",
                "dataField": 'mfgSources',
                "caption":   lang["MANUFACTURING_SOURCES"]
            },
            {
				"id":	'ipInspectInspectGrid25',
                "alignment": "center",
                "dataField": 'mfgProcesses',
                "caption":   lang["MANUFACTURING_PROCESSES"]
            },
            {
				"id":	'ipInspectInspectGrid26',
                "alignment": "center",
                "dataField": 'mfgInspMethods',
                "caption":   lang["MANUFACTURING_INSPECTION_METHODS"]
            },
            {
				"id":	'ipInspectInspectGrid27',
                "alignment": "center",
                "dataField": 'mfgLocation',
                "caption":   lang["MANUFACTURING_LOCATION"]
            },
            {
				"id":	'ipInspectInspectGrid28',
                "alignment": "center",
                "dataField": 'toolingMaterials',
                "caption":   lang["TOOLING_MATERIALS"]
            },
            {
				"id":	'ipInspectInspectGrid29',
                "alignment": "center",
                "dataField": 'naturalManMadeEvent',
                "caption":   lang["NATURAL_MAN_MADE_EVENT"]
            },
            {
				"id":	'ipInspectInspectGrid30',
                "alignment": "center",
                "dataField": 'productionLapse',
                "caption":   lang["PRODUCTION_LAPSE"]
            },
            {
				"id":	'ipInspectInspectGrid31',
                "alignment": "center",
                "dataField": 'faiOther',
                "caption":   lang["OTHER"]
            },
            {
				"id":	'ipInspectInspectGrid32',
                "alignment": "center",
                "dataField": 'customerApprovalReq',
                "caption":   lang["CUSTOMER_APPROVAL_REQUIRED"]
            },
            {
				"id":	'ipInspectInspectGrid33',
                "alignment": "center",
                "dataField": 'customerEngEval',
                "caption":   lang["CUSTOMER_ENGINEERING_EVALUATION"]
            },
            {
				"id":	'ipInspectInspectGrid34',
                "alignment": "center",
                "dataField": 'customerOversightReq',
                "caption":   lang["CUSTOMER_OVERSIGHT_REQUIRED"]
            }];
      return columns;
    }

    getIpToolUsageColumns(lang: Map<string, string>){
        let columns : Array<TipGridColumn>  =[
            {
				"id":	'ipInspectInspectGrid35',
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang["TOOL_NUMBER"],
                "dataField":    'toolNum'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang["DESCRIPTION"],
                "dataField":    'toolNumDesc'
            }
        ];
        return columns;
    }

    getIpInspectInspectionColumns(lang: Map<string, string>, ipType, ipRec, ipPwadmin, self: IpInspectInspect){
        let columns: TipGridColumn[] = [
            {
                "alignment":    "center",
                "dataField":    'critCode',
                "caption":      lang["CRITERIA_CODE"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'critDesc',
                "caption":      lang["DESCRIPTION"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'serialNumber',
                "caption":      lang["SERIAL_NUMBER"],
                "visible":      ipRec.isSerialized == 'T' ? true : false,
                "lookup": {
                    "dataSource": (options) => {
                        let serialList = lodash.cloneDeep(self.inspectionData().serialList);
                        serialList.push({ "serialNum": '' });
                        let dataSourceConfiguration = {
                            "store": serialList
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   'serialNum',
                    "displayExpr": 'serialNum'
                },
                "cellTemplate":  (cellElement, options) => {
                    const container = $(cellElement);
                    container[0].innerText = options.data?.serialNumber ? options.data.serialNumber : "";
                }
            },
            {
                "alignment": "center",
                "dataField": 'piece',
                "caption":   lang["PIECE"],
                //allowEditing: false,
                //cssClass: 'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'measure',
                "dataType":     'string',
                "caption":      lang["VARIABLE_ACTUAL"],
                "cellTemplate": "variableActualViewTemplate"
            },
            {
                "alignment":    "center",
                "dataField":    'attribute',
                "caption":      lang["PASS_FAIL"],
                "lookup": {
                    "dataSource": [
                        { "key": 'PASS', "value": 'PASS' },
                        { "key": 'FAIL', "value": 'FAIL' },
                        { "key": '', "value": '' } ],
                    "valueExpr":   'key',
                    "displayExpr": 'value'
                },
                "cellTemplate":  (cellElement, options) => {
                    const container = $(cellElement);
                    container[0].innerText = options.data?.attribute;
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
                "caption":            lang["FAI_COMPLETE"],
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
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment":    "center",
                "dataField":    'sampleSize',
                "caption":      lang["SAMPLE_SIZE"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'specMin',
                "caption":      lang["MIN"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'specMax',
                "caption":      lang["MAX"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'target',
                "caption":      lang["TARGET"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'passQty',
                "caption":      lang["PASS_QUANTITY"],
                "allowEditing": true,
                "cellTemplate": (cellElement, options) => {
                    const container = $(cellElement);
                    container[0].innerText = options.data?.passQty;
                    // if (options.data.passQty > 0) {
                    //     container.css('background-color', '#01FF33');
                    // }
                }
            },
            {
                "alignment":    "center",
                "dataField":    'failQty',
                "allowEditing": true,
                "caption":      lang["FAIL_QUANTITY"],
                "cellTemplate":  (cellElement, options) => {
                    const container = $(cellElement);
                    container[0].innerText = options.data?.failQty;
                    // if (options.data.failQty > 0) {
                    //     container.css('background-color', 'red');
                    // }
                }
            },
            {
                "alignment": "center",
                "dataField": 'operationStatus',
                "caption":   lang["CRITERIA_STATUS"],
                "lookup": {
                    "dataSource": (options) => {
                        let gOperationStatusList = lodash.cloneDeep(self.inspectionData().gOperationStatusList);
                        gOperationStatusList.push({ "statusCode": '' });
                        let dataSourceConfiguration = {
                            "store": gOperationStatusList
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   'statusCode',
                    "displayExpr": 'statusCode'
                },
                // "cellTemplate": function (container, options) {
                //     if (options.data && (options.data.attribute || options.data.dataCollection || options.data.dateCapture || (options.data.measure !== null && options.data.measure !== undefined))) {
                //         container[0].innerText = options.data.operationStatus ? options.data.operationStatus : "";
                //     } else {
                //         container[0].innerText = '';
                //     }
                // }
            },
            {
                // "id":           'defectCode',
                "alignment":    "center",
                "dataField":    'defectCode',
                "caption":      lang["DEFECT_CODE"],
                "visible":      (ipType.allowDefectCode == 'T') ? true : false,
                "allowEditing": (ipType.allowDefectCode == "T") ? true : false,
                "lookup": {
                    "dataSource": (options) => {
                        let defectCodeList = lodash.cloneDeep(self.inspectionData().defectCodeList);
                        defectCodeList.push({ "defectCode": '' });
                        let dataSourceConfiguration = {
                            "store": defectCodeList
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   'defectCode',
                    "displayExpr": (item) => {
                        if (item) {
                            return item.defectCode + (item.defLongDesc ? " - " + item.defLongDesc : "");
                        }
                    }
                },
                "cellTemplate": (cellElement, options) => {
                    const container = $(cellElement);
                    if (options.data && ((options.data.sampleSize > 1 && options.data.measurementType == 'A' && self.countResultRows(options.data.pk) == 1 && options.data.failQty > 0)
                        || options.data.isMeasurementFailed || (options.data.measurementType == 'A' && options.data.attribute == 'FAIL'))) {
                        container[0].innerText = options.data.defectCode ? self.calculateCellValueForDefectCode(options.data.defectCode, options.data.businessUnit) : "";
                    } else {
                        container[0].innerText = '';
                    }
                }
            },
            {
                // "id":           'dataCollection',
                "alignment":    'center',
                "dataField":    'dataCollection',
                "caption":      lang["DATA_COLLECTION"],
                "cellTemplate":  (cellElement, options) => {
                    const container = $(cellElement);
                    container[0].innerText = options.data?.dataCollection;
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
                // "id":        'dateCapture',
                "alignment": 'center',
                "dataField": 'dateCapture',
                "dataType":  'date',
                "caption":   lang["DATE_CAPTURE"]
            },
            {
                "alignment":    "center",
                "dataField":    'defectLocation',
                "caption":      lang["DEFECT_LOCATION"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'classification',
                "caption":      lang["CLASSIFICATION_CODE"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'skillLevel',
                "caption":      lang["SKILL_LEVEL"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'critType',
                "caption":      lang["CRITERIA_TYPE"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "minWidth":     100,
                "dataField":    'kCriterion',
                "caption":      lang["K_CRITERION"],
                "cssClass":     'readonly',
                "allowEditing": false,
                "format":       formatNumberValue('fixedPoint', 6)
            },
            {
                "alignment":    'center',
                "minWidth":     100,
                "dataField":    'fCriterion',
                "caption":      lang["F_CRITERION"],
                "cssClass":     'readonly',
                "allowEditing": false,
                "format":       formatNumberValue('fixedPoint', 6)
            },
            {
                "alignment":    'center',
                "minWidth":     100,
                "dataField":    'kQualityIndex',
                "caption":      lang["K_QUALITY_INDEX"],
                "cssClass":     'readonly',
                "allowEditing": false,
                "format":       formatNumberValue('fixedPoint', 6)
            },
            {
                "alignment":    'center',
                "minWidth":     100,
                "dataField":    'fValue',
                "caption":      lang["F_VALUE"],
                "cssClass":     'readonly',
                "allowEditing": false,
                "format":       formatNumberValue('fixedPoint', 6)
            },
            {
                "alignment":          'center',
                "minWidth":           100,
                "dataField":          'critIs100PctRequired',
                "dataType":           'boolean',
                "caption":            lang["CRIT_IS_100_PCT_REQUIRED"],
                "cssClass":           'readonly',
                "allowEditing":       false,
                "calculateCellValue":  (data) => {
                    let cellvalue = (data.critIs100PctRequired == 'T' || data.critIs100PctRequired == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":    'center',
                "minWidth":     100,
                "dataField":    'units2',
                "caption":      lang["UOM"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "minWidth":     100,
                "dataField":    'minimumDecimalPrecision',
                "caption":      lang["MINIMUM_DECIMAL_PRECISION"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "minWidth":     100,
                "dataField":    'measurementType',
                "caption":      lang["AV_TYPE"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'gdtPrimary',
                "caption":      lang["GDT"],
                "allowEditing": false,
                "cssClass":     'readonly',
                "cellTemplate":     "gdtPrimaryTemplate",
                "editCellTemplate": "gdtPrimaryTemplate",
            },
            {
                "alignment":    'center',
                "dataField":    'gdtDescription',
                "caption":      lang["GDT_DESC"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'negativeTolerance',
                "caption":      lang["NEGATIVE_TOLERANCE"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'bilateralTolerance',
                "caption":      lang["BILETERAL_TOLERANCE"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'positiveTolerance',
                "caption":      lang["POSITIVE_TOLERANCE"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'toleranceType',
                "caption":      lang["TOLERANCE_CONTROL"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": "center",
                "dataField": 'actionCode',
                "caption":   lang["ACTION"],
                "lookup": {
                    "dataSource": (options) => {
                        let dataSourceConfiguration = {
                            "store": self.actionList ? self.actionList : []
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   'actionCode',
                    "displayExpr": 'actionCode'
                },
            },
            {
                "alignment": "center",
                "dataField": 'findingCode',
                "caption": lang["FINDING"],
                "lookup": {
                    "dataSource":  (options) => {
                        let dataSourceConfiguration = {
                            "store": self.findingList ? self.findingList : []
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr": 'findingCode',
                    "displayExpr": 'findingCode'
                }
            },
            {
                "alignment":    "center",
                "dataField":    'planCode',
                "caption":      lang["DELTEK_METHOD"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'stddev',
                "caption":      lang["STANDARD_DEVIATION"],
                "allowEditing": false,
                "cellTemplate": (cellElement, options) => {
                    const container = $(cellElement);
                    if (options.data && options.data.measurementType == 'V' ) {
                        container[0].innerText = isNullOrUndefined(options.data.stddev) ?
                                                    options.data.stddev : options.data.stddev.toFixed(6);
                    } else {
                        container[0].innerText = '';
                    }
                },
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'aql',
                "caption":      lang["AQL"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'inspectionLevel',
                "caption":      lang["INSPECTION_LEVEL"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'ncNumber',
                "caption":      lang["NC_NUMBER"],
                "allowEditing": false,
                "cellTemplate": (cellElement, options) => {
                    const container = $(cellElement);
                    if (options.data && (options.data.isMeasurementFailed || (options.data.measurementType == 'A' && options.data.attribute == 'FAIL'))) {
                        container[0].innerText = options.data.ncNumber;
                    } else {
                        container[0].innerText = '';
                    }
                }
            },
            {
                "alignment":    "center",
                "dataField":    'ncStatus',
                "caption":      lang["NC_STATUS"],
                "allowEditing": false,
                "cellTemplate": (cellElement, options) => {
                    const container = $(cellElement);
                    if (options.data && (options.data.isMeasurementFailed || (options.data.measurementType == 'A' && options.data.attribute == 'FAIL'))) {
                        container[0].innerText = options.data.ncStatus;
                    } else {
                        container[0].innerText = '';
                    }
                }
			},
			{
				"alignment":    'center',
				"dataField":    'mean',
				"caption":      lang['MEAN'],
				"allowEditing": false,
				"cssClass":     'readonly',
                "cellTemplate": (cellElement, options) => {
                    const container = $(cellElement);
                    if (options.data && options.data.measurementType == 'V' ) {
                        container[0].innerText = isNullOrUndefined(options.data.mean) ?
                                                    options.data.mean : options.data.mean.toFixed(6);
                    } else {
                        container[0].innerText = '';
                    }
                },
			},
            {
                "alignment":    'center',
                "dataField":    'percentQty',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang['QUANTITY_OR_PERCENTAGE']
            }
        ];

        // Conditionally add Cause Code column if enabled in IP Type
        if (ipType?.allowCauseCode == 'T') {
            // Find the index of dateCapture column to insert Cause Code after it
            const dateCaptureIndex = columns.findIndex((col: any) => col.dataField === 'dateCapture');
            const insertIndex = dateCaptureIndex >= 0 ? dateCaptureIndex + 1 : columns.length;

            columns.splice(insertIndex, 0, {
                "alignment": "center",
                "dataField": 'causeCode',
                "caption": lang["CAUSE_CODE"],
                "allowEditing": true,
                "lookup": {
                    "dataSource": (options) => {
                        let causeCodeList = lodash.cloneDeep(self.inspectionData().causeCodeList);
                        causeCodeList.push({ "causeCode": '' });
                        let dataSourceConfiguration = {
                            "store": causeCodeList
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr": "causeCode",
                    "displayExpr": (item) => {
                        if (item) {
                            return item.causeCode + (item.causeLongDesc ? " - " + item.causeLongDesc : "");
                        }
                    }
                }
            });
        }

        return columns;
    }

    ipInspectionSave(request: SaveInspectionRowRequestDTO) {
        return this.angularDataService.ipInspectionSave(request).pipe(
            map(response => response.body)
        );
    }

    getSingleCommonCriteriaLookup(params: SingleCommonCriteriaLookupRequestDTO) {

        return this.angularDataService.getSingleCommonCriteriaLookup(params).pipe(
            map(response => response.body)
        );
    }

    addIpCommonCriteria(params: AddCommonCriteriaRequestDTO) {
        return this.angularDataService.addIpCommonCriteria(params).pipe(
            map(response => response.body)
        );
    }

    findCommonCriteriaIpList(params: FindFormIpCommonCriteriaRequestDTO) {
        return this.angularDataService.findCommonCriteriaIpList(params);
    }

    getCustomDataCalcRunTimeData(params: GetCustomDataCalcRunTimeDataRequestDTO) {
        return this.angularDataService.getCustomDataCalcRunTimeData(params).pipe(
            map(response => response.body)
        );
    }

    saveIpNumCustomDataCalcHist(params: SaveIpNumCustDataCalcHistRequestDTO) {
        return this.angularDataService.saveIpNumCustomDataCalcHist(params).pipe(
            map(response => response.body)
        );
    }

    modifyBlankIpCriteria(params: IpBlankCritRequestDTO) {
        return this.angularDataService.modifyBlankIpCriteria(params).pipe(
            map(response => response.body)
        );
    }

}

