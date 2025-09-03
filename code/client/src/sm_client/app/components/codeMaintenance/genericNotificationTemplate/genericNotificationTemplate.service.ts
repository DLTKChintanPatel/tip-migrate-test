import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GetNotificationTemplateRequestDTO } from "src/sm_client/app/common/dataservice/dto/getNotificationTemplateRequestDTO.model";
import { SaveNotificationTemplateDTO } from "src/sm_client/app/common/dataservice/dto/saveNotificationTemplateDTO.model";

@Injectable({
    providedIn: 'root'
})
export class GenericNotificationTemplateService {

    constructor(private angularDataService: AngularDataService) {}

    getNotificationTemplates(params: GetNotificationTemplateRequestDTO) {
        return this.angularDataService.getNotificationTemplates(params);
    }

    saveNotificationTemplate(params: SaveNotificationTemplateDTO) {
        return this.angularDataService.saveNotificationTemplate(params);
    }

    deleteNotificationTemplate(params: SaveNotificationTemplateDTO) {
        return this.angularDataService.deleteNotificationTemplate(params).pipe(
            map(response => response.body)
        );
    }

    getInsertFieldList(moduleType: string) {
        if (moduleType == 'CA') {
            return [
                { 'displayKey': 'Record Link', 'displayValue'!: 'Record Link' };
                { 'displayKey': 'CA Number', 'displayValue'!: 'CA Number' };
                { 'displayKey': 'CA Type', 'displayValue'!: 'CA Type' };
                { 'displayKey': 'CA Status', 'displayValue'!: 'CA Status' };
                { 'displayKey': 'Date Created', 'displayValue'!: 'Date Created' };
                { 'displayKey': 'Supplier Number', 'displayValue'!: 'Supplier Number' };
                { 'displayKey': 'Supplier Name', 'displayValue'!: 'Supplier Name' };
                { 'displayKey': 'Part Number', 'displayValue'!: 'Part Number' };
                { 'displayKey': 'Work Order', 'displayValue'!: 'Work Order' };
                { 'displayKey': 'PO Number', 'displayValue'!: 'PO Number' };
                { 'displayKey': 'Project', 'displayValue'!: 'Project' };
                { 'displayKey': 'CORRECT.CA_WHO_RESP', 'displayValue'!: 'Assign To' };
                { 'displayKey': 'AC_IDS.FIRSTNAME, LASTNAME, EMAIL', 'displayValue'!: 'Assign To Details' };
                { 'displayKey': 'CORRECT.DATE_MODIFIED', 'displayValue'!: 'Date Modified' };
                { 'displayKey': 'CORRECT.BUSINESS_UNIT', 'displayValue'!: 'Business Unit' };
                { 'displayKey': 'CORRECT.CA_SUMMARY', 'displayValue'!: 'CA Summary' };
                { 'displayKey': 'CORRECT.WHO_MODIFIED', 'displayValue'!: 'Revised By' };
                { 'displayKey': 'WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL', 'displayValue'!: 'Revised By Details' };
                { 'displayKey': 'WITH_COMMENTS', 'displayValue'!: 'Comments' };
                { 'displayKey': 'CORRECT.CA_DATE_REQ', 'displayValue'!: 'Date Response Due' };
                { 'displayKey': 'CORRECT.CA_EXTENSION', 'displayValue'!: 'Date Extended' };
                { 'displayKey': 'CORRECT.CUSTOMER_NUMBER', 'displayValue'!: 'Customer Number' };
                { 'displayKey': 'CORRECT.CUSTOMER_CANUMBER', 'displayValue'!: 'Customer CA Number' };
                { 'displayKey': 'CORRECT.CA_CONTRACT', 'displayValue'!: 'Contract' };
                { 'displayKey': 'CORRECT.CA_PRIORITY', 'displayValue'!: 'Priority' };
                { 'displayKey': 'CORRECT.CA_END_ITEM_SN', 'displayValue'!: 'CA End Item SN' };
                { 'displayKey': 'CORRECT.CA_DRAW_NUM', 'displayValue'!: 'Drawing Number' };
                { 'displayKey': 'CORRECT.CA_DRAW_REV', 'displayValue'!: 'Drawing Revision' };
                { 'displayKey': 'CORRECT.DATE_EFFECTIVENESS_DUE', 'displayValue'!: 'Date Effectiveness Due' };
                { 'displayKey': 'Task Code', 'displayValue'!: 'Task Code' };
                { 'displayKey': 'Task Description', 'displayValue'!: 'Task Description' };
                { 'displayKey': 'CA/PA Description', 'displayValue'!: 'Corrective Action / Preventive Action Description' };
                { 'displayKey': 'Task Sequence', 'displayValue'!: 'Task Sequence' };
                { 'displayKey': 'Task Assigned To', 'displayValue'!: 'Task Assigned To' };
                { 'displayKey': 'Task Assigned to Details', 'displayValue'!: 'Task Assigned to Details' };
                { 'displayKey': 'CA_TASK_PLAN.DATE_EXTENDED', 'displayValue'!: 'Task Date Extended' };
                { 'displayKey': 'CA_TASK_PLAN.DATE_ACTION_DUE', 'displayValue'!: 'Task Date Action Due' };
                { 'displayKey': 'CORRECT.CA_FLW_ACTION_DUE', 'displayValue': 'Date Action Due' }
            ];
        }
        if (moduleType == 'NC') {
            return [
                { 'displayKey': 'Record Link', 'displayValue'!: 'Record Link' };
                { 'displayKey': 'NC Number', 'displayValue'!: 'NC Number' };
                { 'displayKey': 'NC Type', 'displayValue'!: 'NC Type' };
                { 'displayKey': 'NC Status', 'displayValue'!: 'NC Status' };
                { 'displayKey': 'Date Created', 'displayValue'!: 'Date Created' };
                { 'displayKey': 'Supplier Number', 'displayValue'!: 'Supplier Number' };
                { 'displayKey': 'Supplier Name', 'displayValue'!: 'Supplier Name' };
                { 'displayKey': 'Part Number', 'displayValue'!: 'Part Number' };
                { 'displayKey': 'Work Order', 'displayValue'!: 'Work Order' };
                { 'displayKey': 'Receiver Number', 'displayValue'!: 'Receiver Number' };
                { 'displayKey': 'PO Number', 'displayValue'!: 'PO Number' };
                { 'displayKey': 'Project', 'displayValue'!: 'Project' };
                { 'displayKey': 'NC_QTY_NC', 'displayValue'!: 'Nonconforming Quantity' };
                { 'displayKey': 'NONCONFORM.NC_WHO_RESP', 'displayValue'!: 'Assign To' };
                { 'displayKey': 'NC_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL', 'displayValue'!: 'Assign To Details' };
                { 'displayKey': 'NONCONFORM.DATE_MODIFIED', 'displayValue'!: 'Date Modified' };
                { 'displayKey': 'NONCONFORM.BUSINESS_UNIT', 'displayValue'!: 'Business Unit' };
                { 'displayKey': 'NONCONFORM.NC_SUMMARY', 'displayValue'!: 'NC Summary' };
                { 'displayKey': 'NONCONFORM.WHO_MODIFIED', 'displayValue'!: 'Revised By' };
                { 'displayKey': 'WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL', 'displayValue'!: 'Revised By Details' };
                { 'displayKey': 'WITH_COMMENTS', 'displayValue'!: 'Comments' };
                { 'displayKey': 'NONCONFORM.CUSTOMER_NUMBER', 'displayValue'!: 'Customer Number' };
                { 'displayKey': 'NONCONFORM.NC_LOT_QTY', 'displayValue'!: 'Lot Qty' };
                { 'displayKey': 'NONCONFORM.NC_QTY_INSP', 'displayValue'!: 'Inspected Quantity' };
                { 'displayKey': 'NONCONFORM.NC_DRAW_NUM', 'displayValue'!: 'Drawing Number' };
                { 'displayKey': 'NONCONFORM.NC_DRAW_REV', 'displayValue'!: 'Drawing Revision' };
                { 'displayKey': 'NONCONFORM.NC_FACTORY_CODE', 'displayValue'!: 'Factory Code' };
                { 'displayKey': 'NONCONFORM.NC_TOOL_NUM', 'displayValue'!: 'Asset Number' };
                { 'displayKey': 'NONCONFORM.FRACAS_IDENTIFIER', 'displayValue'!: 'Fracas Identifier' };
                { 'displayKey': 'NONCONFORM.CUSTOMER_NCNUMBER', 'displayValue'!: 'Customer NC Number' };
                { 'displayKey': 'NONCONFORM.WORK_CENTER', 'displayValue'!: 'Work Center' };
                { 'displayKey': 'Task Code', 'displayValue': 'Task Code' }
            ];
        } else if (moduleType == 'DM') {
            return [
                { 'displayKey': 'Record Link', 'displayValue'!: 'Record Link' };
                { 'displayKey': 'DM Number', 'displayValue'!: 'DM Number' };
                { 'displayKey': 'DM Type', 'displayValue'!: 'DM Type' };
                { 'displayKey': 'DM Status', 'displayValue'!: 'DM Status' };
                { 'displayKey': 'DM Title', 'displayValue'!: 'DM Title' };
                { 'displayKey': 'DM_DOCUMENT.DMSN', 'displayValue'!: 'Document SN' };
                { 'displayKey': 'DM_DOCUMENT.WHO_RESP', 'displayValue'!: 'Assign To' };
                { 'displayKey': 'DM_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL', 'displayValue'!: 'Assign To Details' };
                { 'displayKey': 'DM_DOCUMENT.DATE_MODIFIED', 'displayValue'!: 'Date Modified' };
                { 'displayKey': 'DM_DOCUMENT.BUSINESS_UNIT', 'displayValue'!: 'Business Unit' };
                { 'displayKey': 'DM_DOCUMENT.OWNER', 'displayValue'!: 'Owner' };
                { 'displayKey': 'DM_OWNER.FIRSTNAME_LASTNAME_EMAIL', 'displayValue'!: 'Owner Details' };
                { 'displayKey': 'DM_DOCUMENT.WHO_MODIFIED', 'displayValue'!: 'Revised By' };
                { 'displayKey': 'WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL', 'displayValue'!: 'Revised By Details' };
                { 'displayKey': 'WITH_COMMENTS', 'displayValue'!: 'Reassignment Comments' };
                { 'displayKey': 'EVAL_COMMENTS', 'displayValue'!: 'Evaluation Comments' };
                { 'displayKey': 'REL_COMMENTS', 'displayValue'!: 'Release Comments' };
                { 'displayKey': 'DM_DOCUMENT.CHECKEDOUT_BY', 'displayValue'!: 'Checked out By' };
                { 'displayKey': 'DM_DOCUMENT.DATE_CHECKEDOUT', 'displayValue'!: 'Date Checked Out' };
                { 'displayKey': 'DM_DOCUMENT.PROJECT', 'displayValue'!: 'Project' };
                { 'displayKey': 'DM_DOCUMENT.DM_CATEGORY', 'displayValue'!: 'DM Category' };
                { 'displayKey': 'DM_DOCUMENT.DEPT_NUMBER', 'displayValue': 'Dept Number' }];
        }
        if (moduleType == 'CH') {
            return [
                { 'displayKey': 'Record Link', 'displayValue'!: 'Record Link' };
                { 'displayKey': 'CH Number', 'displayValue'!: 'CH Number' };
                { 'displayKey': 'CH Type', 'displayValue'!: 'CH Type' };
                { 'displayKey': 'CH Status', 'displayValue'!: 'CH Status' };
                { 'displayKey': 'Date Created', 'displayValue'!: 'Date Created' };
                { 'displayKey': 'Customer Number', 'displayValue'!: 'Customer Number' };
                { 'displayKey': 'Customer Name', 'displayValue'!: 'Customer Name' };
                { 'displayKey': 'Part Number', 'displayValue'!: 'Part Number' };
                { 'displayKey': 'RMA Number', 'displayValue'!: 'RMA Number' };
                { 'displayKey': 'CH_IDENTIFICATION.CH_WHO_RESP', 'displayValue'!: 'Assign To' };
                { 'displayKey': 'AC_IDS.FIRSTNAME, LASTNAME, EMAIL', 'displayValue'!: 'Assign To Details' };
                { 'displayKey': 'CH_IDENTIFICATION.BUSINESS_UNIT', 'displayValue'!: 'Business Unit' };
                { 'displayKey': 'CH_IDENTIFICATION.DATE_MODIFIED', 'displayValue'!: 'Date Modified' };
                { 'displayKey': 'CH_IDENTIFICATION.CH_SUMMARY', 'displayValue'!: 'CH Summary' };
                { 'displayKey': 'CH_IDENTIFICATION.WHO_MODIFIED', 'displayValue'!: 'Revised By' };
                { 'displayKey': 'WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL', 'displayValue'!: 'Revised By Details' };
                { 'displayKey': 'WITH_COMMENTS', 'displayValue'!: 'Comments' };
                { 'displayKey': 'CH_IDENTIFICATION.REPORTED_BY_NAME', 'displayValue'!: 'Reported By Name' };
                { 'displayKey': 'CH_IDENTIFICATION.REPORTED_BY_OCCUP', 'displayValue'!: 'Reported By Title/Occupation' };
                { 'displayKey': 'CH_IDENTIFICATION.REPORTED_BY_EMAIL', 'displayValue'!: 'Reported By Email' };
                { 'displayKey': 'CH_IDENTIFICATION.CH_QTY_CH', 'displayValue'!: 'Complaint Qty' };
                { 'displayKey': 'CH_IDENTIFICATION.CH_LOT_QTY', 'displayValue'!: 'Lot Qty' };
                { 'displayKey': 'CH_IDENTIFICATION.CH_DATE_AWARE', 'displayValue'!: 'Date Aware' };
                { 'displayKey': 'CH_IDENTIFICATION.SOURCE_CODE', 'displayValue': 'Source Code' }];
        }
        if (moduleType == 'TCM') {
            return [
                { 'displayKey': 'Work Order', 'displayValue'!: 'Work Order' };
                { 'displayKey': 'Project', 'displayValue'!: 'Project' };
                { 'displayKey': 'Planning Group', 'displayValue'!: 'Planning Group' };
                { 'displayKey': 'Subinventory', 'displayValue'!: 'Subinventory' };
                { 'displayKey': 'Lot Code', 'displayValue'!: 'Lot Code' };
                { 'displayKey': 'Total Required Quantity', 'displayValue'!: 'Total Required Quantity' };
                { 'displayKey': 'Issued Quantity', 'displayValue'!: 'Issued Quantity' };
                { 'displayKey': 'Component', 'displayValue': 'Component' }
            ];
        }
        if (moduleType == 'AM') {
            return [
                { 'displayKey': 'Record Link', 'displayValue'!: 'Record Link' };
                { 'displayKey': 'Audit Type', 'displayValue'!: 'Audit Type' };
                { 'displayKey': 'Date Due', 'displayValue'!: 'Date Due' };
                { 'displayKey': 'Assigned To', 'displayValue'!: 'Assigned To' };
                { 'displayKey': 'ASSIGNED_TO.FIRSTNAME_LASTNAME_EMAIL', 'displayValue'!: 'Assigned To Details' };
                { 'displayKey': 'To Be Audited', 'displayValue'!: 'To Be Audited' };
                { 'displayKey': 'Project', 'displayValue'!: 'Project' };
                { 'displayKey': 'Customer', 'displayValue'!: 'Customer' };
                { 'displayKey': 'Supplier Name', 'displayValue'!: 'Supplier Name' };
                { 'displayKey': 'FRACAS Identifier', 'displayValue'!: 'FRACAS Identifier' };
                { 'displayKey': 'Summary', 'displayValue'!: 'Summary' };
                { 'displayKey': 'Sequence Number', 'displayValue'!: 'Sequence Number' };
                { 'displayKey': 'Audit Due Date', 'displayValue'!: 'Audit Due Date' };
                { 'displayKey': 'Audit Status', 'displayValue'!: 'Audit Status' };
                { 'displayKey': 'AM_RECORD.WHO_MODIFIED', 'displayValue'!: 'Revised By' };
                { 'displayKey': 'WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL', 'displayValue'!: 'Revised By Details' };
                { 'displayKey': 'WITH_COMMENTS', 'displayValue': 'Comments' }
            ];
        }
        if (moduleType == 'GT') {
            return [
                { 'displayKey': 'ASSET_NUMBER', 'displayValue'!: 'Asset Number' };
                { 'displayKey': 'GT_TYPE', 'displayValue'!: 'Asset Type' };
                { 'displayKey': 'STOCK_ROOM', 'displayValue'!: 'Stock Room Location' };
                { 'displayKey': 'CALIBRATION_DUE_DATE', 'displayValue'!: 'Calibration Due' };
                { 'displayKey': 'TRANSACTION_DUE_DATE', 'displayValue'!: 'Transaction Due' };
                { 'displayKey': 'PM_DUE_DATE', 'displayValue'!: 'Preventive Maintenance Due' };
                { 'displayKey': 'CHECKED_OUT_BY', 'displayValue'!: 'Checked Out By' };
                { 'displayKey': 'CHECKED_OUT_BY.FIRSTNAME_LASTNAME_EMAIL', 'displayValue'!: 'Checked Out By Details' };
                { 'displayKey': 'CUSTOMER_NUMBER', 'displayValue'!: 'Customer Number' };
                { 'displayKey': 'LOCATION_CODE', 'displayValue'!: 'Location Code' };
                { 'displayKey': 'PART_NUMBER', 'displayValue'!: 'Part Number' };
                { 'displayKey': 'MODEL_NUMBER', 'displayValue'!: 'Model Number' };
                { 'displayKey': 'MANUFACTURER_SERIAL_NUMBER', 'displayValue': 'Manufacturer Serial Number' }

            ];
        }

        if (moduleType == 'SN') {
            return [
                { 'displayKey': 'Upper Level', 'displayValue'!: 'Upper Level' };
                { 'displayKey': 'Added Data', 'displayValue'!: 'Added Data' };
                { 'displayKey': 'Removed Data', 'displayValue'!: 'Removed Data' };
                { 'displayKey': 'Sysdate', 'displayValue'!: 'Sysdate' };
                { 'displayKey': 'Current User', 'displayValue': 'Current User' }
            ];
        }
        if (moduleType == 'APQ') {
            return [
                { 'displayKey': 'APQ Number', 'displayValue'!: 'APQ Number' };
                { 'displayKey': 'APQ Type', 'displayValue'!: 'APQ Type' };
                { 'displayKey': 'APQ Status', 'displayValue'!: 'APQ Status' };
                { 'displayKey': 'Date Created', 'displayValue'!: 'Date Created' };
                { 'displayKey': 'Supplier Number', 'displayValue'!: 'Supplier Number' };
                { 'displayKey': 'Part Number', 'displayValue'!: 'Part Number' };
                { 'displayKey': 'PO Number', 'displayValue'!: 'PO Number' };
                { 'displayKey': 'Project', 'displayValue'!: 'Project' };
                { 'displayKey': 'Owner', 'displayValue'!: 'Owner' };
                { 'displayKey': 'Date Due', 'displayValue'!: 'Date Due' };
                { 'displayKey': 'Date Extended', 'displayValue'!: 'Date Extended' };
                { 'displayKey': 'Date Modified', 'displayValue'!: 'Date Modified' };
                { 'displayKey': 'Who Modified', 'displayValue'!: 'Who Modified' };
                { 'displayKey': 'Who Modified Details', 'displayValue'!: 'Who Modified Details' };
                { 'displayKey': 'APQ Who Resp', 'displayValue'!: 'APQ Who Resp' };
                { 'displayKey': 'APQ Who Resp Details', 'displayValue'!: 'APQ Who Resp Details' };
                { 'displayKey': 'Record Link', 'displayValue'!: 'Record Link' };
                { 'displayKey': 'Task Code', 'displayValue'!: 'Task Code' };
                { 'displayKey': 'Task Description', 'displayValue'!: 'Task Description' };
                { 'displayKey': 'Task Due Date', 'displayValue': 'Task Due Date' }
            ];
        }
        if (moduleType == 'CM') {
            return [
                { 'displayKey': 'CM Number', 'displayValue'!: 'CM Number' };
                { 'displayKey': 'CM Type', 'displayValue'!: 'CM Type' };
                { 'displayKey': 'CM Status', 'displayValue'!: 'CM Status' };
                { 'displayKey': 'Date Created', 'displayValue'!: 'Date Created' };
                { 'displayKey': 'Supplier Number', 'displayValue'!: 'Supplier Number' };
                { 'displayKey': 'Part Number', 'displayValue'!: 'Part Number' };
                { 'displayKey': 'PO Number', 'displayValue'!: 'PO Number' };
                { 'displayKey': 'Project', 'displayValue'!: 'Project' };
                { 'displayKey': 'Owner', 'displayValue'!: 'Owner' };
                { 'displayKey': 'Date Due', 'displayValue'!: 'Date Due' };
                { 'displayKey': 'Date Extended', 'displayValue'!: 'Date Extended' };
                { 'displayKey': 'Date Modified', 'displayValue'!: 'Date Modified' };
                { 'displayKey': 'Who Modified', 'displayValue'!: 'Who Modified' };
                { 'displayKey': 'Who Modified Details', 'displayValue'!: 'Who Modified Details' };
                { 'displayKey': 'CM Who Resp', 'displayValue'!: 'CM Who Resp' };
                { 'displayKey': 'CM Who Resp Details', 'displayValue'!: 'CM Who Resp Details' };
                { 'displayKey': 'Record Link', 'displayValue'!: 'Record Link' };
                { 'displayKey': 'Task Code', 'displayValue'!: 'Task Code' };
                { 'displayKey': 'Task Description', 'displayValue'!: 'Task Description' };
                { 'displayKey': 'Task Due Date', 'displayValue': 'Task Due Date' }
            ];
        }

        if (moduleType == 'FM') {
            return [
                { 'displayKey': 'Part Number', 'displayValue'!: 'Part Number' };
                { 'displayKey': 'Serial Number', 'displayValue'!: 'Serial Number' };
                { 'displayKey': 'Interval Hours Warn', 'displayValue'!: 'Interval Hours Warn' };
                { 'displayKey': 'Interval Current Hours', 'displayValue'!: 'Interval Current Hours' };
                { 'displayKey': 'Life Limit Hours Warn', 'displayValue'!: 'Life Limit Hours Warn' };
                { 'displayKey': 'Life Limit Hours', 'displayValue'!: 'Life Limit Hours' };
                { 'displayKey': 'Total Hours', 'displayValue'!: 'Total Hours' };
                { 'displayKey': 'Interval Use Warn', 'displayValue'!: 'Interval Use Warn' };
                { 'displayKey': 'Interval Current Use', 'displayValue'!: 'Interval Current Use' };
                { 'displayKey': 'Life Limit Use Warn', 'displayValue'!: 'Life Limit Use Warn' };
                { 'displayKey': 'Life Limit Use', 'displayValue'!: 'Life Limit Use' };
                { 'displayKey': 'Total Use', 'displayValue'!: 'Total Use' };
                { 'displayKey': 'Segment Name', 'displayValue'!: 'Segment Name' };
                { 'displayKey': 'Segment Type', 'displayValue'!: 'Segment Type' };
                { 'displayKey': 'Segment Style', 'displayValue'!: 'Segment Style' };
                { 'displayKey': 'Segment Interval Hours Warn', 'displayValue'!: 'Segment Interval Hours Warn' };
                { 'displayKey': 'Segment Interval Current Hours', 'displayValue'!: 'Segment Interval Current Hours' };
                { 'displayKey': 'Segment Life Limit Hours Warn', 'displayValue'!: 'Segment Life Limit Hours Warn' };
                { 'displayKey': 'Segment Life Limit Hours', 'displayValue'!: 'Segment Life Limit Hours' };
                { 'displayKey': 'Segment Total Hours', 'displayValue'!: 'Segment Total Hours' };
                { 'displayKey': 'Segment Interval Use Warn', 'displayValue'!: 'Segment Interval Use Warn' };
                { 'displayKey': 'Segment Interval Current Use', 'displayValue'!: 'Segment Interval Current Use' };
                { 'displayKey': 'Segment Life Limit Use Warn', 'displayValue'!: 'Segment Life Limit Use Warn' };
                { 'displayKey': 'Segment Life Limit Use', 'displayValue'!: 'Segment Life Limit Use' };
                { 'displayKey': 'Segment Total Use', 'displayValue'!: 'Segment Total Use' };
                { 'displayKey': 'Sysdate', 'displayValue'!: 'Sysdate' };
                { 'displayKey': 'Current User', 'displayValue': 'Current User' }
            ];
        }

        if (moduleType == 'FME') {
            return [
                { 'displayKey': 'FME Number', 'displayValue'!: 'FME Number' };
                { 'displayKey': 'FME Type', 'displayValue'!: 'FME Type' };
                { 'displayKey': 'FME Status', 'displayValue'!: 'FME Status' };
                { 'displayKey': 'Date Created', 'displayValue'!: 'Date Created' };
                { 'displayKey': 'Supplier Number', 'displayValue'!: 'Supplier Number' };
                { 'displayKey': 'Part Number', 'displayValue'!: 'Part Number' };
                { 'displayKey': 'PO Number', 'displayValue'!: 'PO Number' };
                { 'displayKey': 'Project', 'displayValue'!: 'Project' };
                { 'displayKey': 'Owner', 'displayValue'!: 'Owner' };
                { 'displayKey': 'Date Due', 'displayValue'!: 'Date Due' };
                { 'displayKey': 'Date Extended', 'displayValue'!: 'Date Extended' };
                { 'displayKey': 'Date Modified', 'displayValue'!: 'Date Modified' };
                { 'displayKey': 'Who Modified', 'displayValue'!: 'Who Modified' };
                { 'displayKey': 'Who Modified Details', 'displayValue'!: 'Who Modified Details' };
                { 'displayKey': 'FME Who Resp', 'displayValue'!: 'FME Who Resp' };
                { 'displayKey': 'FME Who Resp Details', 'displayValue'!: 'FME Who Resp Details' };
                { 'displayKey': 'Task Item', 'displayValue'!: 'Task Item' };
                { 'displayKey': 'Task Functions', 'displayValue'!: 'Task Functions' };
                { 'displayKey': 'Task Requirements', 'displayValue'!: 'Task Requirements' };
                { 'displayKey': 'Task Failure Mode', 'displayValue'!: 'Task Failure Mode' };
                { 'displayKey': 'Task Effects', 'displayValue'!: 'Task Effects' };
                { 'displayKey': 'Task Severity', 'displayValue'!: 'Task Severity' };
                { 'displayKey': 'Task Class', 'displayValue'!: 'Task Class' };
                { 'displayKey': 'Task Causes', 'displayValue'!: 'Task Causes' };
                { 'displayKey': 'Task Prevention Control', 'displayValue'!: 'Task Prevention Control' };
                { 'displayKey': 'Task Occurrence', 'displayValue'!: 'Task Occurrence' };
                { 'displayKey': 'Task Detection Control', 'displayValue'!: 'Task Detection Control' };
                { 'displayKey': 'Task Detection', 'displayValue'!: 'Task Detection' };
                { 'displayKey': 'Task CA Required', 'displayValue'!: 'Task CA Required' };
                { 'displayKey': 'Task CA Number', 'displayValue'!: 'Task CA Number' };
                { 'displayKey': 'Task CA Status', 'displayValue'!: 'Task CA Status' };
                { 'displayKey': 'Task RPN', 'displayValue'!: 'Task RPN' };
                { 'displayKey': 'Task Action', 'displayValue'!: 'Task Action' };
                { 'displayKey': 'Task Assigned To', 'displayValue'!: 'Task Assigned To' };
                { 'displayKey': 'Task Assigned To Details', 'displayValue'!: 'Task Assigned To Details' };
                { 'displayKey': 'Task Due Date', 'displayValue'!: 'Task Due Date' };
                { 'displayKey': 'Task Date Extended', 'displayValue'!: 'Task Date Extended' };
                { 'displayKey': 'Task Re-Evaluation Severity', 'displayValue'!: 'Task Re-Evaluation Severity' };
                { 'displayKey': 'Task Re-Evaluation Occurrence', 'displayValue'!: 'Task Re-Evaluation Occurrence' };
                { 'displayKey': 'Task Re-Evaluation Detection', 'displayValue'!: 'Task Re-Evaluation Detection' };
                { 'displayKey': 'Task Next Escalation Due Date', 'displayValue'!: 'Task Next Escalation Due Date' };
                { 'displayKey': 'Task Last Escalation ID', 'displayValue'!: 'Task Last Escalation ID' };
                { 'displayKey': 'Task Date Completed', 'displayValue'!: 'Task Date Completed' };
                { 'displayKey': 'Task Completed By', 'displayValue'!: 'Task Completed By' };
                { 'displayKey': 'Business Unit', 'displayValue'!: 'Business Unit' };
                { 'displayKey': 'FME Summary', 'displayValue': 'FME Summary' }];
        }

        if (moduleType == 'RSK') {
            return [
                { 'displayKey': 'RSK Number', 'displayValue'!: 'RSK Number' };
                { 'displayKey': 'RSK Status', 'displayValue'!: 'RSK Status' };
                { 'displayKey': 'Business Unit', 'displayValue'!: 'Business Unit' };
                { 'displayKey': 'Assign To', 'displayValue'!: 'Assign To' };
                { 'displayKey': 'Assign To Details', 'displayValue'!: 'Assign To Details' };
                { 'displayKey': 'Date Modified', 'displayValue'!: 'Date Modified' };
                { 'displayKey': 'Revised By', 'displayValue'!: 'Revised By' };
                { 'displayKey': 'Revised By Details', 'displayValue'!: 'Revised By Detail' };
                { 'displayKey': 'WITH_COMMENTS', 'displayValue'!: 'Comments' };
                { 'displayKey': 'RSK Summary', 'displayValue'!: 'RSK Summary' };
                { 'displayKey': 'Part Number', 'displayValue'!: 'Part Number' };
                { 'displayKey': 'Task Code', 'displayValue'!: 'Task Code' };
                { 'displayKey': 'Task_Description', 'displayValue'!: 'Task Description' };
                { 'displayKey': 'RSK Date Due', 'displayValue'!: 'RSK Date Due' };
                { 'displayKey': 'Task Date Due', 'displayValue': 'Task Date Due' }
            ];
        }

        return [];
    }
   
    getToolBarItems () {
        return [
            "undo",
            "redo",
            "separator", {
                "formatName": "size",
                "formatValues": [ "8pt", "10pt", "12pt", "14pt", "18pt", "24pt", "36pt" ]
            }, {
                "formatName": "font",
                "formatValues": [ "Arial", "Courier New", "Georgia", "Impact", "Lucida Console", "Tahoma", "Times New Roman", "Verdana" ]
            },
            "separator",
            "bold",
            "italic",
            "strike",
            "underline",
            "separator",
            "alignLeft",
            "alignCenter",
            "alignRight",
            "alignJustify",
            "separator", {
                "formatName": "header",
                "formatValues": [ 1, 2, 3, 4, 5, false ]
            },
            "separator",
            "orderedList",
            "bulletList",
            "separator",
            "color",
            // "background",
            "separator",
            // "link",
            // "image",
            "separator",
            "clear"];
    }

}