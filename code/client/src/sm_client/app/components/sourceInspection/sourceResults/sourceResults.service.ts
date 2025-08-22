import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
// TODO: Fix hlog import - import $log from "hlog";
import { map } from "rxjs/operators";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import * as lodash from 'lodash';
import { SiStdLinesRequestDTO } from "src/sm_client/app/common/dataservice/dto/siStdLinesRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { NonconformanceListRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceListRequestDTO.model";
import { SaveSourceInspectionRowRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveSourceInspectionRowRequestDTO.model";
import { SiIdentificationRequestDTO } from "src/sm_client/app/common/dataservice/dto/siIdentificationRequestDTO.model";
import { AttachmentCopyRequestDTO } from "src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { ReassignSiRequestDTO } from "src/sm_client/app/common/dataservice/dto/reassignSiRequestDTO.model";
import { AttachmentRequestDTO } from "src/sm_client/app/common/dataservice/dto/attachmentRequestDTO.model";

@Injectable({
    providedIn: 'root'
})
export class SourceResultsService {

    constructor(private angularDataService: AngularDataService) {};

    saveInspection(saveRequest: SaveSourceInspectionRowRequestDTO, hideLoadPanel, sync) {
        return this.angularDataService.saveInspection(saveRequest, hideLoadPanel, sync)
    }

    getSupplierDefaultContacts(params: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(params).pipe(
            map(response => response.body)
        )
    }

    reassignSi(params: ReassignSiRequestDTO) {
        return this.angularDataService.reassignSi(params).pipe(
            map(response => response.body)
        )
    }

    lockSourceInspection(params: SiIdentificationRequestDTO) {
        return this.angularDataService.lockSourceInspection(params).pipe(
            map(response => response.body)
        )
    }

    getAdhocAttachment(params: AttachmentRequestDTO) {
        return this.angularDataService.getAdhocAttachment(params).pipe(
            map(response => response.body)
        )
    }

    getInstructionMemo(qryParms: MemoRequestDTO) {
        return this.angularDataService.getSupplierHistoryComments(qryParms).pipe(
            map(response => response.body)
        );
    }
    
    getStandardRemarkData() {
        return this.angularDataService.getStandardRemarkData('RI').pipe(
            map(response => response.body)
        );
    }

    unlockSourceInspection(params: SiIdentificationRequestDTO, cleanUp) {
        return this.angularDataService.unlockSourceInspection(params, cleanUp).pipe(
            map(response => response.body)
        )
    }

    copyAttachments(params: AttachmentCopyRequestDTO) {
        return this.angularDataService.copyAttachments(params);
    }

    //get the nc list information for any open NCs associated to the inspection
    getOpenNcData(orderNum, serialNumber, businessUnit) {
        const request: NonconformanceListRequestDTO = {};
        request.orderNum = orderNum;
        request.serialNumber = serialNumber;
        request.businessUnit = businessUnit;
        request.masterBusinessUnit = this.angularDataService.getUser().getUserData().masterBusinessUnit;
        return firstValueFrom(this.angularDataService.getOpenNcData(request).
        pipe(map(response => response.body))).then(response => {
           return  Promise.resolve(response);
        });
       
    }

    validateNumberOfToolsForCriteria(criteriaRow, riToolUsageData, riSetup) {
        let pass = true;
        if (riSetup.toolNumbersEntered != "N") {
            if (criteriaRow.toolNumbersRequired === "T") {
                let critTools = riToolUsageData.filter(tool => {
                    return (tool.critCode === criteriaRow.critCode) && (tool.critSn === criteriaRow.critSN) && (tool.critType === criteriaRow.critType);
                });
                pass = critTools.length >= criteriaRow.minimumNumberToolsRequired;
            }
        }
        return pass;
    }

    IsSuppressCriteriaMeasureIp(rowOperationStatus, operationStatusList) {
        const operationStatusCode = this.getOperationStatusRecordFromCode(rowOperationStatus, operationStatusList);
        let ok = false;
        if (operationStatusCode) {
            ok = operationStatusCode.suppressCriteriaMeasureRi === "T";
        }
        return ok;
    }

    getResultGridColumns(lang, siCriteriaDTO, operationStatusList): TipGridColumn[] {
         return  [
            {
                
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'critCode',
                "caption":      lang.CRITERIA_CODE
            },
            {
                
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'critDesc',
                "caption":      lang.DESCRIPTION
            },
            {
               
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'serialNumber',
                "caption": lang.SERIAL_NUMBERS
            },
            {
               
                "alignment":    'center',
                "dataField":    'measure',
                "dataType":     'number',
                "caption":      lang.VARIABLE_ACTUAL,
                "cellTemplate":  (cellElement, options) =>  {
                    const container = $(cellElement);
                    if (options.data.measurementType === 'V') {
                        container.addClass('ge-blue-background');  //Gets overridden every even row.
                    } else {
                        container.addClass('readonly');
                    }
                    container[0].innerText = this.handleMinimumDecimalPrecision(options.data.measure, options.data.minimumDecimalPrecision);
                }
            },
            {
               
                "alignment":    'center',
                "dataField":    'attribute',
                "caption":      lang.PASS_FAIL,
                "cellTemplate": (cellElement, options) => {
                    const container = $(cellElement);
                    if (options.data.measurementType === 'A') {
                        container.addClass('ge-blue-background');  //Gets overridden every even row.
                    } else {
                        container.addClass('readonly');
                    }
                    container[0].innerText = options.data.attribute;
                }
            },
            {
                "alignment":    'center',
                "allowEditing": false,
                "cssClass":     'readonly',
                "dataField":    'specMin',
                "caption":      lang.MINIMUM
            },
            {
                "alignment":    'center',
                "dataField":    'specMax',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.MAXIMUM
            },
            {
              
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'target',
                "dataType":     'number',
                "caption":      lang.TARGET,
                "cellTemplate":  (cellElement, options) =>  {
                    const container = $(cellElement);
                    container[0].innerText = this.handleMinimumDecimalPrecision(options.data.target, options.data.minimumDecimalPrecision);
                }
            },
            {
              
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'sampleSize',
                "caption":      lang.SAMPLE_QTY,
            },
            {
              
                "alignment":    'center',
                "dataField":    'measurePassQty',
                "caption":      lang.PASS_QTY,
                "cellTemplate":  (cellElement, options) => {
                    const container = $(cellElement);
                    container[0].innerText = options.data.measurePassQty;
                    if (options.data.measurePassQty > 0) {
                        container.addClass('tip-green-background');
                    }
                }
            },
            {
               
                "alignment":    'center',
                "dataField":    'measureFailQty',
                "caption":      lang.FAIL_QTY,
                "cellTemplate":  (cellElement, options) => {
                    const container = $(cellElement);
                    container[0].innerText = options.data.measureFailQty;
                    if (options.data.measureFailQty > 0) {
                        container.addClass('tip-red-background');
                    }
                }
            },
            {
               
                "alignment":    'center',
                "dataField":    'operationStatus',
                "cellTemplate": (cellElement, options) => {  //Hide for non complete row
                    const container = $(cellElement);
                    let o = options.data;
                    //Only allow display of operation status for a set of conditions with sing/multi row and measurements suppression.
                    let measurementRows = 0;
                    siCriteriaDTO.forEach(c => {
                        if ((c.critCode === o.critCode) && (c.critSN === o.critSN) && (c.critType === o.critType)) {
                            measurementRows++;
                        }
                    });
                    let isMultiRow = measurementRows > 1;
                    let measurementSuppressed = !this.allowCriteriaValidationFromOperationStatus(o.operationStatus, operationStatusList);
                    let measurementTaken = ((o.measurementType === 'A' && o.attribute) || (o.measurementType === 'V' && lodash.isNumber(o.measure)));
                    let canDisplayCriteriaStatus =
                            (!isMultiRow || //Single row always display operationstatus (criteria status)
                            (isMultiRow &&  //ON a criteria code with multiple rows (multi serial number and/or multiple measurements per piece required...
                                (measurementSuppressed             //Display on multi row if criteria suppressed no matter if measurements are taken.
                                || measurementTaken                //else if a measurement is taken then display operation status on this row.
                                || o.userSelectedOperationStatusOnMultiRow)));  //else if the user has entered the first status with no measurements, show that unique row.
                    if (canDisplayCriteriaStatus) {
                        container[0].innerText = options.data.operationStatus;
                    }
                },
                "caption": lang.STATUS,
            },
            {
           
                "alignment":    'center',
                "dataField":    'defectCode',
                "cellTemplate": (cellElement, options) => {  //Hide for non complete row
                    const container = $(cellElement);
                    let o = options.data;
                    if (!this.allowCriteriaValidationFromOperationStatus(o.operationStatus, operationStatusList) || (((o.measurementType === 'A' && o.attribute) || (o.measurementType === 'V' && lodash.isNumber(o.measure))) && (o.measureFailQty > 0))) {
                        container[0].innerText = options.data.defectCode;
                    }
                },
                "caption": lang.DEFECT_CODE
            },
            {
               
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'rowOrder',
                "caption":      lang.ROW_ORDER
            },
            {
         
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'piece',
                "cellTemplate": (cellElement, options) => {
                    const container = $(cellElement);
                    if (options.data.serialAutoPop) {
                        container.addClass('readonly');
                    }
                    container[0].innerText = options.data.piece;
                },
                "caption": lang.PIECES
            },
            {
                "allowEditing": false,
                "caption":      'Failed Row',
                "cssClass":     'readonly',
                "dataField":    'failed',
                "visible":      false
            }
        ];
     
    }

    getOperationStatusRecordFromCode(operationStatus, operationStatusList) {
        //Find operation code record by operation code.
        let osCode = null;
        for (let j = 0; j < operationStatusList.length - 1; j++) {
            if (operationStatusList[j].statusCode === operationStatus) {
                osCode = operationStatusList[j];
                break;
            }
        }
        return osCode;
    }
    allowCriteriaValidationFromOperationStatus(operationStatus, OperationStatusList) {
        const osCode = this.getOperationStatusRecordFromCode(operationStatus, OperationStatusList);
        let ok = true;
        if (osCode) {
            ok = !(osCode.ipComplete === "T" && osCode.suppressCriteriaMeasureIp === "T");
        }
        return ok;
    }

    /**
     * The following logic is due to this requirement -
     * In the Measurement Results screens in modules IP, RI, GT, and SPC (e.g. Receiving Inspection Measurement Results), the precision will be applied like a
     * real Minimum Decimal Precision.  The Measure (or Variable Actual) values entered in the Measurement Results Grid will not be rounded or cut-off.  But if
     * user enters the number of digits after decimal less than the Minimum Decimal Precision, then zeros will be padded to match the precision.  Add the
     * Minimum Decimal Precision column in the Measurement Result Grid.  All the six Criteria fields Minimum, Target, Maximum, Min-Tolerance, Bilateral
     * Tolerance, and Max-Tolerance in the grid will be displayed with the adjusted precision.
     */
    handleMinimumDecimalPrecision(originalValueAsNumber, minDecimalPrecision) {
        var updatedValue = originalValueAsNumber;
        // TODO: Fix hlog usage - $log.info('Value of measurement is :  ', originalValueAsNumber);
        // TODO: Fix hlog usage - $log.info('Value of minimumDecimalPrecision is :  ', minDecimalPrecision);

        if (originalValueAsNumber &&
            (!isNaN(originalValueAsNumber)) &&
            minDecimalPrecision &&
            (minDecimalPrecision > 0)
        ) {
            var originalValueAsString = originalValueAsNumber.toString();
            if (originalValueAsString.length > 0) {
                var numberOfDigitsAfterDecimalPoint = 0;
                if (originalValueAsString.indexOf(".") !== -1) {
                    numberOfDigitsAfterDecimalPoint = (originalValueAsString.split("."))[1].length;
                }
                // TODO: Fix hlog usage - $log.info('Value of numberOfDigitsAfterDecimalPoint is : ', numberOfDigitsAfterDecimalPoint);
                if (numberOfDigitsAfterDecimalPoint < minDecimalPrecision) {
                    updatedValue = (parseFloat(originalValueAsString).toFixed(minDecimalPrecision));
                    // TODO: Fix hlog usage - $log.info('Value of updatedValue is : ', updatedValue);
                }
            }
        }
        return updatedValue;
    }

    getSiIdentificationData(params, lockRecord) {
        let userData = this.angularDataService.getUser().getUserData();
        let request: SiIdentificationRequestDTO = {
            "risn":                     params.risn,
            "supplier":                 params.supplier,
            "siteCode":                 params.siteCode,
            "businessUnit":             userData.businessUnit,
            "masterBusinessUnit":       userData.masterBusinessUnit,
            "lotQty":                   params.lotQty,
            "whoModified":              userData.loginId,
            "poNumber":                 params.poNumber,
            "poLine":                   params.lineNumber,
            "partNumber":               params.partNumber,
            "manufacturer":             params.manufacturer,
            "inspStatus":               params.inspStatus,
            "allowRiUseCriteriaStatus": userData.consolidatedSecurityGroup.allowRiUseCriteriaStatus,
            "securityGroups":           userData.securityGroups,
            "lockRecord":               lockRecord

        };

        return this.angularDataService.getSiIdentiData(request).pipe(
            map(response => response.body)
        );
    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getMemo(request).pipe(
            map(response => response.body)
        );
    }

    getSiStandardText(request: SiStdLinesRequestDTO) {
        return this.angularDataService.getSiStandardText(request).pipe(
            map(response => response.body)
        );
    }

    getStandardTextGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'shortDesc',
                "caption":   lang.STANDARD_TEXT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

}