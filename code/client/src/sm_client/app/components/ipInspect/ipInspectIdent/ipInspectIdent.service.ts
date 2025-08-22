// LINT_TAG 76F34441FA0EA50CF7639904B51E4A2EFA3D5D9F9742ACBC2C0DAA284CA7A096
'use strict';

import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {IPInspectionResponseDTO} from "src/sm_client/app/common/dataservice/dto/iPInspectionResponseDTO.model";
import {map} from "rxjs/operators";
import {ItemMasterRequestDTO} from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import {Injectable} from "@angular/core";
import {IpInspectDomain} from "../ipInspect.domain";
import {IpTypeParamsDomain} from "../../ipInspectAdministration/ipTypeParams/ipTypeParams.domain";
import { FindFormProjectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormProjectListRequestDTO.model';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';
import { LocationCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model';
import { populateCustomerName } from "src/sm_client/app/utils/customerUtils";
@Injectable()
export class IpInspectIdentService {
    locus: string;
    constructor ( public angularDataService: AngularDataService, public domain: IpInspectDomain) {}

    saveIPInspectDTO(params: IPInspectionResponseDTO) {
        return this.angularDataService.updateIpRecord(params).pipe(
            map(response => response.body)
        );
    }
    getProjectList(params: FindFormProjectListRequestDTO) {
        return this.angularDataService.getProjectList(params);
        // return this.angularDataService.getProjectList(params).pipe(
        //     map(response => response.body)
        // );
    }
    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params).pipe(
            map(response => response.body)
        );
    }

    defaultUiFieldsCrit (isInitiating: boolean,domain: IpInspectDomain , isSerialized  ) {
        let criticalView = [
            {
                "id":                "typeCode",
                "elementType":       isInitiating ? "input" : "dropdownOper",
                "displayLabelID":    "IP_TYPE",
                "isVisible":         true,
                "isReadOnly":        isInitiating ? true : false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "typeCode",
                "dropdownselection": "ipTypes",
                "ngChangeEventName": "typeCodeShift"
            },
            {
                "id":             "lotQty",
                "elementType":    "number",
                "displayLabelID": "INSPQTY",
                "isVisible":      true,
                "isReadOnly":     (domain && domain.locus && domain.locus == "SFE") ? isSerialized() : false,
                "isRequired":     true,
                "drawRedBorder":  false,
                "dataSourceName": "newRec",
                "bindValue":      "lotQty",
                "min":            1,
                "max":            9999999999
            },
            {
                "id":                "iptype",
                "elementType":       "dropdown",
                "displayLabelID":    "INSPECTION_TYPE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "iptype",
                "dropdownselection": "enumTypes",
                "ngChangeEventName": "iptypeChange",
            },
            {
                "id":             "hostOrderNumber",
                "elementType":    "input",
                "displayLabelID": "HOST_ORDER_NUMBER",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "newRec",
                "bindValue":      "hostOrderNumber",
                "maxlength":      "130"
            },
            {
                "id":                "workOrder",
                "elementType":       "searchableinput",
                "displayLabelID":    "WORK_ORDER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "workOrder",
                "ngClickEventName":  "openWorkOrderFind",
                "maxlength":         "50",
                "ngChangeEventName": "workOrderChanged",
                "ngBlurEventName":   "getWorkOrderData"
            },
            {
                "id":               "partNumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "partNumber",
                "ngClickEventName": "openPartFind",
                "ngBlurEventName":  "partSubLoad",
                "maxlength":        "50"
            },
            {
                "id":             "partDesc",
                "elementType":    "input",
                "displayLabelID": "PART_DESCRIPTION",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "newRec",
                "bindValue":      "partDesc",
            },
            {
                "id":             "partRevision",
                "elementType":    "input",
                "displayLabelID": "PART_REVISION",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "newRec",
                "bindValue":      "partRevision",
                "maxlength":      "20"
            },
            {
                "id":                "operationCode",
                "elementType":       "searchableinput",
                "displayLabelID":    "OPERATION_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "operationCode",
                "ngBlurEventName":   "getOperationCodeData",
                "ngClickEventName":  "openOperationCodeFindForm",
                "ngChangeEventName": "operationCodeChanged",
                "maxlength":         "15"
            },
            {
                "id":               "stepOrder",
                "elementType":      "searchablenumber",
                "displayLabelID":   "STEP_ORDER",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "stepOrder",
                "ngClickEventName": "openStepSubStepFindForm",
                "maxlength":        "10"
            },
            {
                "id":               "stepOrderSub",
                "elementType":      "searchablenumber",
                "displayLabelID":   "SUB_STEP_ORDER",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "stepOrderSub",
                "ngClickEventName": "openStepSubStepFindForm",
                "maxlength":        "10"
            },
            {
                "id":               "project",
                "elementType":      "searchableinput",
                "displayLabelID":   "PROJECT",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "project",
                "ngClickEventName": "openProjectFind",
                "maxlength":        "50"
            },
            {
                "id":               "contract",
                "elementType":      "searchableinput",
                "displayLabelID":   "CONTRACT",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "contract",
                "ngClickEventName": "openContractFind",
                "maxlength":        "130"
            },
            {
                "id":               "workCenter",
                "elementType":      "searchableinput",
                "displayLabelID":   "WORK_CENTER",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "workCenter",
                "ngClickEventName": "openWorkCenterFind",
                "maxlength":        "30"
            },
            {
                "id":               "location",
                "elementType":      "searchableinput",
                "displayLabelID":   "LOCATION_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "location",
                "ngClickEventName": "openLocationFind",
                "maxlength":        "60"
            },
            {
                "id":             "drawingRev",
                "elementType":    "input",
                "displayLabelID": "DRAWING_REVISION",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "newRec",
                "bindValue":      "drawingRev",
                "maxlength":      "10"
            },
            {
                "id":               "factoryCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "FACTORY_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "factoryCode",
                "ngClickEventName": "openFactoryFind",
                "maxlength":        "10"
            },
            {
                "id":               "programCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "PROGRAM_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "programCode",
                "ngClickEventName": "openProgramFind",
                "maxlength":        "20"
            },
            {
                "id":               "warehouse",
                "elementType":      "searchableinput",
                "displayLabelID":   "WAREHOUSE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "warehouse",
                "ngClickEventName": "openWarehouseFind",
                "maxlength":        "8"
            },
            {
                "id":                "reinspect",
                "elementType":       "checkbox",
                "displayLabelID":    "REINSPECTION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "reinspect",
                "ngChangeEventName": "reinspectChanged"
            },
            {
                "id":             "salesOrderNumber",
                "elementType":    "input",
                "displayLabelID": "SALES_ORDER_NUM",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "newRec",
                "bindValue":      "salesOrderNumber",
                "maxlength":      "20"
            },
            {
                "id":             "salesOrderLineNumber",
                "elementType":    "input",
                "displayLabelID": "SALES_ORDER_LINE",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "newRec",
                "bindValue":      "salesOrderLineNumber",
                "maxlength":      "10"
            },
            {
                "id":                "partGroup",
                "elementType":       "searchableinput",
                "displayLabelID":    "PART_GROUP",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "partGroup",
                "ngClickEventName":  "openPartGroupFind",
                "ngChangeEventName": "valChanged",
            }
        ];
        return criticalView;
    }

    defaultUiFieldsAdmin(iptypeparamsdomain: IpTypeParamsDomain) {
        let adminDrawerView = [
            {
                "id":             "ipsn",
                "elementType":    "input",
                "displayLabelID": "INSPECTION_SEQUENCE_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.inspectDetails.ipRec",
                "bindValue":      "ipsn",
            },
            {
                "id":                "inspStatus",
                "elementType":       "input",
                "displayLabelID":    "INSPECTION_STATUS",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "inspStatus",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "partCriticalityCode",
                "maxlength":         15,
                "elementType":       "searchableinput",
                "displayLabelID":    "PART_CRITICALITY",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "partCriticalityCode",
                "ngChangeEventName": "valChanged",
                "ngClickEventName":  "openPartCriticalityFindForm"
            },
            {
                "id":                "commRefNum",
                "maxlength":         81,
                "elementType":       "searchableinput",
                "displayLabelID":    "COMMODITY_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "commRefNum",
                "ngClickEventName":  "openCommodityFind",
                "ngChangeEventName": "valChanged",
            },
            {
                "id":                "productGroup",
                "elementType":       "searchableinput",
                "displayLabelID":    "PRODUCT_GROUP",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "productGroup",
                "ngClickEventName":  "openProdGroupFind",
                "ngChangeEventName": "valChanged",
                "maxlength":         16
            },
            {
                "id":                "productSubgroup",
                "maxlength":         10,
                "elementType":       "searchableinput",
                "displayLabelID":    "PRODUCT_SUB_GROUP",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "productSubgroup",
                "ngClickEventName":  "openProdSubGroupFind",
                "ngChangeEventName": "valChanged",
            },
            {
                "id":                "currentOperation",
                "elementType":       "input",
                "displayLabelID":    "CURRENT_OPERATION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "currentOperation",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "currentOperDesc",
                "elementType":       "input",
                "displayLabelID":    "CURRENT_OPERATION_DESCRIPTION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "currentOperDesc",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "drawingNumber",
                "elementType":       "input",
                "displayLabelID":    "DRAWING_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "drawingNumber",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "customerNumber",
                "maxlength":         30,
                "elementType":       "searchableinput",
                "displayLabelID":    "CUSTOMER_NUM",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "customerNumber",
                "ngClickEventName":  "openCustomerFind",
                "ngChangeEventName": "valChanged",
                "ngBlurEvent":       () => populateCustomerName(this.domain.inspectDetails.ipRec, this.angularDataService),
            },
            {
                "id":                "customerName",
                "maxlength":         80,
                "elementType":       "mixedcasesearchableinputnouserentry",
                "displayLabelID":    "CUSTOMER_NAME",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "customerName",
                "ngClickEventName":  "openCustomerFind",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "fracasIdentifier",
                "maxlength":         15,
                "elementType":       "searchableinput",
                "displayLabelID":    "FRACAS_IDENTIFIER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "fracasIdentifier",
                "ngChangeEventName": "valChanged",
                "ngClickEventName":  "openFracasIdentifierFindForm"
            },
            {
                "id":                "partPlanner",
                "maxlength":         12,
                "elementType":       "searchableinput",
                "displayLabelID":    "PLANNER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "partPlanner",
                "ngClickEventName":  "findPlanner",
                "ngChangeEventName": "valChanged"

            },
            {
                "id":                "orderDate",
                "elementType":       "date",
                "displayLabelID":    "DATE_RELEASED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "orderDate",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "dueDate",
                "elementType":       "date",
                "displayLabelID":    "DATE_COMPLETE_SCHED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "dueDate",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                      "dateInsp",
                "elementType":             "input",
                "displayLabelID":          "DATE_INSPECTION_STARTED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "dateInsp",
                "ngChangeEventName":       "valChanged",
                "isLockIconVisible":       !(iptypeparamsdomain && iptypeparamsdomain.showIpTypeHistory),
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "startedBy",
                "elementType":             "input",
                "displayLabelID":          "STARTED_BY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "startedBy",
                "ngChangeEventName":       "valChanged",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownStartedBy"
            },
            {
                "id":                      "workSupervisor",
                "maxlength":               8,
                "elementType":             "searchableinput",
                "displayLabelID":          "WORK_SUPERVISOR",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "workSupervisor",
                "ngClickEventName":        "findSuper",
                "ngChangeEventName":       "valChanged",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownWorkSupervisor",
            },
            {
                "id":                "mfgProcessRef",
                "elementType":       "input",
                "displayLabelID":    "MFG_PROCESS_REF",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "mfgProcessRef",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "mfgPartNumber",
                "maxlength":         50,
                "elementType":       "searchableinput",
                "displayLabelID":    "MFG_PART_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "mfgPartNumber",
                "ngChangeEventName": "valChanged",
                "ngClickEventName":  "openMfgPartFindForm"
            },
            {
                "id":                "supplierPartNumber",
                "maxlength":         50,
                "elementType":       "searchableinput",
                "displayLabelID":    "SUPPLIER_PART_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "supplierPartNumber",
                "ngChangeEventName": "valChanged",
                "ngClickEventName":  "openSupPartFindForm"
            },
        ];

        return adminDrawerView;
    }

    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(
            map(response => response.body)
        );
    }

}

