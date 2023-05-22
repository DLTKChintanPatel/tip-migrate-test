import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ComponentPartFromBOMRequestDTO } from "src/sm_client/app/common/dataservice/dto/componentPartFromBOMRequestDTO.model";
import { ComponentRefDesFromBOMRequestDTO } from "src/sm_client/app/common/dataservice/dto/componentRefDesFromBOMRequestDTO.model";
import { FindPartNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/findPartNumberRequestDTO.model";
import { GetGSerialAssignRecordsRequestDTO } from "src/sm_client/app/common/dataservice/dto/getGSerialAssignRecordsRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { OpenNcSnListRequestDTO } from "src/sm_client/app/common/dataservice/dto/openNcSnListRequestDTO.model";
import { OperationCodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/operationCodeRequestDTO.model";
import { SerialReworkRequestDTO } from "src/sm_client/app/common/dataservice/dto/serialReworkRequestDTO.model";
import { SfeFindWorkOrderListRequestDTO } from "src/sm_client/app/common/dataservice/dto/sfeFindWorkOrderRequestDTO.model";
import { SFEToolUsageDTO } from "src/sm_client/app/common/dataservice/dto/sFEToolUsageDTO.model";
import { SFEToolUsageRequestDTO } from "src/sm_client/app/common/dataservice/dto/sFEToolUsageRequestDTO.model";
import { SupervisorAuthenticateRequestDTO } from "src/sm_client/app/common/dataservice/dto/supervisorAuthenticateRequestDTO.model";
import { SupplierFromReceiverRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierFromReceiverRequestDTO.model";
import { SupplierSiteCodesRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierSiteCodesRequestDTO.model";
import { TestInspectSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/testInspectSaveRequestDTO.model";
import { TestInspectSerialRequestDTO } from "src/sm_client/app/common/dataservice/dto/testInspectSerialRequestDTO.model";
import { TestInspectValidationRequestDTO } from "src/sm_client/app/common/dataservice/dto/testInspectValidationRequestDTO.model";
import { ValidatePNReqestDTO } from "src/sm_client/app/common/dataservice/dto/validatePNReqestDTO.model";
import { WorkOrderSnOperationsListRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderSnOperationsListRequestDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { TestInspectCreateSetupRequestDTO } from "../../../../common/dataservice/dto/testInspectCreateSetupRequestDTO.model";
import { TestInspectDefectCodeListRequestDTO } from "../../../../common/dataservice/dto/testInspectDefectCodeListRequestDTO.model";
import { TipGridColumn } from "../../../tipBasicComponents/grid/grid.types";
import { GetGWorkOrderOperationStepsListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getGWorkOrderOperationStepsListRequestDTO.model";

@Injectable({
    providedIn: "root"
})
export class TestInspectCreateService {
    constructor ( private angularDataService: AngularDataService) {
    }

    getSnSetup() {
        return this.angularDataService.getSnSetup().pipe(map(result => result.body));
    }

    getSupplierSiteCodes(params: SupplierSiteCodesRequestDTO) {
        return this.angularDataService.getSupplierSiteCodes(params).pipe(map(response => response.body));
    }

    getDefectCodeListByOperation(params: TestInspectDefectCodeListRequestDTO) {
        return this.angularDataService.getDefectCodeListByOperation(params).pipe(map(response => response.body));
    }

    getTestInspectionSetup(params: TestInspectCreateSetupRequestDTO) {
        return this.angularDataService.getTestInspectionSetup(params).pipe(map(response => response.body));
    }

    validateTestInspect(params: TestInspectValidationRequestDTO) {
        return this.angularDataService.validateTestInspect(params).pipe(map(response => response.body));
    }

    saveTestInspect(params: TestInspectSaveRequestDTO) {
        return this.angularDataService.saveTestInspect(params).pipe(map(response => response.body));
    }

    getGSerialAssignRecords(params: GetGSerialAssignRecordsRequestDTO) { 
        return this.angularDataService.getGSerialAssignRecords(params);
    }

    getSupplierFromReceiver(params: SupplierFromReceiverRequestDTO) {
        return this.angularDataService.getSupplierFromReceiver(params).pipe(map(response => response.body));
    }

    getOpenNcSnList(params: OpenNcSnListRequestDTO) {
        return this.angularDataService.getOpenNcSnList(params).pipe(map(response => response.body));
    }

    getNotCompleteSnOperations(params: WorkOrderSnOperationsListRequestDTO) {
        return this.angularDataService.getNotCompleteSnOperations(params).pipe(map(response => response.body));
    }

    getShopRecordToolsData(params: SFEToolUsageRequestDTO) {
        return this.angularDataService.getShopRecordToolsData(params).pipe(map(response => response.body));
    }

    getWorkOrderOperationStepsListFindForm(params: GetGWorkOrderOperationStepsListRequestDTO) {
        return this.angularDataService.getWorkOrderOperationStepsListFindForm(params).pipe(map(response => response.body))
    }

    getShopDataCollectionGridColumns(lang: Map<string, string>): TipGridColumn[]  {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang["TOOL_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumDesc',
                "caption":   lang["DESCRIPTION"]
            },
        ];
        return columns;
    }

    getMultDefectColumns(lang: any, dataObject: { defectCodeList?: any; snSetup?: any; }): TipGridColumn[] {
        let data = dataObject.defectCodeList;
        return [
            {
                "alignment": "center",
                "dataField": 'defectCode',
                "lookup":    {
                    "dataSource":  data,
                    "valueExpr":   'defectCode',
                    "displayExpr": 'defectCode'
                },
                "caption":      'Defect Code',
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.defectCode;
                }
            }, {
                "alignment": "center",
                "dataField": 'defectQty',
                "dataType":  'number',
                "caption":   'Defect Qty'
            }, {
                "alignment":    "center",
                "dataField":    'refDesignator',
                "caption":      'Ref Designator',
                "cellTemplate": function (container, options) {
                    container[0].innerText = (options.data.refDesignator) ? options.data.refDesignator.toUpperCase() : "";
                },
                "visible": dataObject.snSetup.componentRefDesigValidate === 'D' ? false : true,
            }, {
                "alignment":    "center",
                "dataField":    'partNumber',
                "caption":      'Part Number',
                "cellTemplate": function (container, options) {
                    container[0].innerText = (options.data.partNumber) ? options.data.partNumber.toUpperCase() : "";
                },
                "visible": dataObject.snSetup.componentValidate === 'D' ? false : true,
            }, {
                "alignment":    "center",
                "dataField":    'ncRequired',
                "caption":      'Defect Code NC Required',
                "allowEditing": false,
                "cssClass":     'readonly',
                "dataType":     'boolean'
            }, {
                "alignment":    "center",
                "dataField":    'isNcRequired',
                "caption":      'NC Required',
                "allowEditing": false,
                "dataType":     'boolean',
            }, {
                "alignment":    "center",
                "dataField":    'failChainRequired',
                "caption":      'Require Fail Chain',
                "allowEditing": false,
                "cssClass":     'readonly',
                "dataType":     'boolean'
            }, {
                "alignment":    "center",
                "dataField":    'serialNumber',
                "caption":      'Serial Number',
                "cellTemplate": function (container, options) {
                    container[0].innerText = (options.data.serialNumber) ? options.data.serialNumber.toUpperCase() : "";
                },
                "visible": dataObject.snSetup.componentSnValidate === 'D' ? false : true,
            }, {
                "alignment":    "center",
                "dataField":    'lotCode',
                "caption":      'Lot Code',
                "cellTemplate": function (container, options) {
                    container[0].innerText = (options.data.lotCode) ? options.data.lotCode.toUpperCase() : "";
                },
                "visible": dataObject.snSetup.componentLotValidate === 'D' ? false : true,
            }, {
                "alignment":    "center",
                "dataField":    'heatCode',
                "caption":      'Heat Code',
                "cellTemplate": function (container, options) {
                    container[0].innerText = (options.data.heatCode) ? options.data.heatCode.toUpperCase() : "";
                },
                "visible": dataObject.snSetup.componentHeatValidate === 'D' ? false : true,
            }, {
                "alignment":    "center",
                "dataField":    'dateCode',
                "caption":      'Date Code',
                "cellTemplate": function (container, options) {
                    container[0].innerText = (options.data.dateCode) ? options.data.dateCode.toUpperCase() : "";
                },
                "visible": dataObject.snSetup.componentDateValidate === 'D' ? false : true,
            }
        ];
    }

    getStandardRemarkColumns(lang: Map<string, string>): TipGridColumn[] {
        return [
            {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang['DESCRIPTION'],
                "dataField":    'shortDesc'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang['BUSINESS_UNIT'],
                "dataField":    'businessUnit'
            }
        ];
    }

    getStandardRemarkMemo(qryParms: { standardTextMtsn: any; businessUnit: any; }) {
        let parms: MemoRequestDTO = {
            "rStatus":      'A',
            "mtsn":         qryParms.standardTextMtsn,
            "moduleType":   'G',
            "businessUnit": qryParms.businessUnit  //JPC 3/8/16 Standard Remarks can be lbu or mbu.
        };
        return this.angularDataService.getStandardRemarkMemo(parms);
    }
    
    appendStandardRemarkModalValue(standardRemarkAttachSettings: any, resultAttachSettings: any, resultAttachmentGrp: number) {
        let copyAttachmentsDTO = {
            "copyFromAttachmentDTO": {} as any,
            "copyToAttachmentDTO":   {} as any
        };

        copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = standardRemarkAttachSettings.moduleType;
        copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
        copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = standardRemarkAttachSettings.businessUnit;
        copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = standardRemarkAttachSettings.attachmentGrp;

        copyAttachmentsDTO.copyToAttachmentDTO.moduleType = resultAttachSettings.moduleType;
        copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
        copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = resultAttachSettings.businessUnit;
        copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = resultAttachSettings.attachmentGrp;

        this.angularDataService.copyAttachments(copyAttachmentsDTO)
            .subscribe(result => {
                resultAttachmentGrp = result;
                resultAttachSettings.attachmentGrp = result;
            });
    }

    getComponentPartFromBOM(qryParams: ComponentPartFromBOMRequestDTO) {
        return this.angularDataService.getComponentPartFromBOM(qryParams).pipe(map(response => response.body));
    }

    getComponentRefDesFromBOM(qryParams: ComponentRefDesFromBOMRequestDTO) {
        return this.angularDataService.getComponentRefDesFromBOM(qryParams).pipe(map(response => response.body));
    }

    checkPartNumber(params: ValidatePNReqestDTO) {
        return this.angularDataService.checkPartNumber(params).pipe(map(response => response.body));
    }

    sfeSaveTool(params: SFEToolUsageDTO) {
        return this.angularDataService.sfeSaveTool(params).pipe(map(response => response.body));
    }

    validateToolNumber(toolNum: string, gageValidate: string) {
        return this.angularDataService.validateToolNumber(toolNum, gageValidate).pipe(map(response => response.body));
    }

    sfeDeleteTool(params: SFEToolUsageDTO) {
        return this.angularDataService.sfeDeleteTool(params).pipe(map(response => response.body));
    }

    supervisorAuthenticate(params: SupervisorAuthenticateRequestDTO) {
        return this.angularDataService.supervisorAuthenticate(params);
    }

    setRetestReinspect(serials: any, setRetstReinspct: string, dataObj: any): Promise<boolean> {
        return new Promise<boolean>(resolve => {
            let userData: any = this.angularDataService.getUser().getUserData();
            if (setRetstReinspct === 'T') {
                let parms: SerialReworkRequestDTO = {
                    "serialNums":   serials,
                    "partNumber":   dataObj.partNumber,
                    "operation":    dataObj.operationCode,
                    "businessUnit": userData.businessUnit,
                    "stepOrder":    dataObj.stepOrder,
                    "stepOrderSub": dataObj.stepOrderSub
                };
                userData = '';
                firstValueFrom(this.getSerialRework(parms)).then((result) => {
                    resolve(result.rework);
                });
            } else {
                resolve(false);
            }
        })
    }

    getValidationOjbect() {
        return {
            "inspPartRev": {
                "required": true,
                "invalid":  false,
                "tooltip":  ""
            },
            "comPartNumber": {
                "required": true,
                "invalid":  false,
                "tooltip":  ""
            },
            "comSupplier": {
                "required": false,
                "invalid":  false,
                "tooltip":  ""
            },
            "comSiteCode": {
                "required": false,
                "invalid":  false,
                "tooltip":  ""
            },
            "comRefDes": {
                "required": true,
                "invalid":  false,
                "tooltip":  ""
            },
            "defCode": {
                "required": false,
                "invalid":  false,
                "tooltip":  ""
            },
            "reqTool": {
                "required": false,
                "invalid":  false,
                "tooltip":  ""
            },
            "resultRemarks": {
                "required": false,
                "invalid":  false,
                "tooltip":  ""
            },
            "comSn": {
                "required": true,
                "invalid":  false,
                "tooltip":  ""
            },
        };
    }

    getMiscObjects() {
        // for the single Defect
        return {
            "componentDetails": {
                "partNumber":          null,
                "serialNumber":        null,
                "refDesignator":       null,
                "dateCode":            null,
                "heatCode":            null,
                "lotCode":             null,
                "traceCode":           null,
                "supplier":            null,
                "siteCode":            null,
                "operatorResponsible": null
            },
            // for multiple defect table
            "componentItem": {
                "defectCode":        0,
                "defectQty":         null,
                "refDesignator":     null,
                "partNumber":        null,
                "ncRequired":        null,
                "failChainRequired": null,
                "serialNumber":      null,
                "lotCode":           null,
                "heatCode":          null,
                "dateCode":          null
            },
            "toolNumEntry": {
                "toolNumDesc":        "",
                "toolNum":            "",
                "toolBeingValidated": false
            }
        };
    }

    getAttachSettings(isViewOnly) {
        return {
            "instructionAttachSettings": {
                "isViewOnly":          true,
                "moduleType":          "SN",
                "canInsertAttachment": false,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        "",
                "attachmentGrp":       0,
                "viewingDoc":          false
            },
            "resultAttachSettings": {
                "isViewOnly":              isViewOnly,
                "moduleType":              "SN",
                "canInsertAttachment":     true,
                "maxAttachmentSize":       0,
                "allowProprietary":        false,
                "canShowProprietary":      false,
                "businessUnit":            "",
                "attachmentGrp":           0,
                "viewingDoc":              false,
                "excludeDocRev":           true,
                "requirePagesForPdfFiles": true
            },
            "standardRemarkAttachSettings": {
                "isViewOnly":          true,
                "moduleType":          "G",
                "canInsertAttachment": false,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        "",
                "attachmentGrp":       0,
                "viewingDoc":          false,
                "isNotLegacy":         true
            }
        };
    }



    getSerialRework(qryParams: SerialReworkRequestDTO) {
        return this.angularDataService.getSerialRework(qryParams).pipe(map(response => response.body));
    }

    getTestInspectSerialAssign(qryParams: TestInspectSerialRequestDTO) {
        return this.angularDataService.getTestInspectSerialAssign(qryParams).pipe(map(response => response.body));
    }

    getOperation(qryParams: OperationCodeRequestDTO) {
        return this.angularDataService.getOperation(qryParams).pipe(map(response => response.body));
    }

    getPartNumberList(qryParams: FindPartNumberRequestDTO) {
        return this.angularDataService.getPartNumberList(qryParams);
    }

    findWorkOrderList(qryParams: SfeFindWorkOrderListRequestDTO) {
        return this.angularDataService.findWorkOrderList(qryParams);
    }

}