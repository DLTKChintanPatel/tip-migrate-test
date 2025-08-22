import { Injectable } from "@angular/core";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root'
})
export class FaiListService {
    constructor(private angularDataService: AngularDataService){}

    getFaiListColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                alignment: "center",
                dataField: 'partNumber',
                caption:   lang['PART_NUMBER']
            },
            {
                alignment: "center",
                dataField: 'partRevision',
                caption:   lang['PART_REVISION']
            },
            {
                alignment: "center",
                dataField: 'workOrder',
                caption:   lang['WORK_ORDER']
            },
            {
                alignment: "center",
                dataField: 'operationCode',
                caption:   lang['OPERATION_CODE']
            },
            {
                alignment: "center",
                dataField: 'factoryCode',
                caption:   lang['FACTORY_CODE']
            },
            {
                alignment: "center",
                dataField: 'firstDate',
                caption:   lang['DATE_FAI'],
                dataType:  "date",
            },
            {
                alignment: "center",
                dataField: 'faiComplete',
                caption:   lang['FIRST_ARTICLE_INSPECTION_COMPLETE']
            },
            {
                alignment: "center",
                dataField: 'completedBy',
                caption:   lang['COMPLETED_BY']
            },
            {
                alignment: "center",
                dataField: 'dateCompleted',
                caption:   lang['DATE_COMPLETED'],
                dataType:  "date",
            },
            {
                alignment: "center",
                dataField: 'forceFiOnNextR',
                caption:   lang['REACTIVATE_FAI']
            },
            {
                alignment: "center",
                dataField: 'reasonForReactivation',
                caption:   lang['REACTIVATE_REASON']
            },
            {
                alignment: "center",
                dataField: 'partType',
                caption:   lang['PART_TYPE']
            },
            {
                alignment: "center",
                dataField: 'faiType',
                caption:   lang['FAI_TYPE']
            },
            {
                alignment: "center",
                dataField: 'reason',
                caption:   lang['FAI_FULL_PARTIAL_REASON']
            },
            {
                alignment: "center",
                dataField: 'serialNum',
                caption:   lang['SERIAL_NUMBER']
            },
            {
                alignment: "center",
                dataField: 'reviewedBy',
                caption:   lang['REVIEWED_BY']
            },
            {
                alignment: "center",
                dataField: 'reviewDate',
                caption:   lang['DATE_REVIEW'],
                dataType:  "date",
            },
            {
                alignment: "center",
                dataField: 'faiOrgCode',
                caption:   lang['FAI_SUPPLIER']
            },
            {
                alignment: "center",
                dataField: 'poNumber',
                caption:   lang['PO_NUMBER']
            },
            {
                alignment: "center",
                dataField: 'ipsn',
                caption:   lang['FAI_IDENTIFIER'],
                headerCellTemplate: (headerElement, headerInfo) => {
                    $(headerElement).text(headerInfo.column.caption); // Set the column header text
                    $(headerElement).attr('title', lang['INSPECTION_SEQUENCE_NUMBER']); // Set the tooltip
                }
            },
            {
                alignment: "center",
                dataField: 'hardCopy',
                caption:   lang['HARD_COPY_PRINTOUT_ON_FILE']
            },
            {
                alignment: "center",
                dataField: 'designChange',
                caption:   lang['DESIGN_CHANGE']
            },
            {
                alignment: "center",
                dataField: 'configEffectiveDate',
                caption:   lang['CONF_EFFECTIVE_DATE'],
                dataType:  "date",
            },
            {
                alignment: "center",
                dataField: 'mfgSources',
                caption:   lang['MANUFACTURING_SOURCES']
            },
            {
                alignment: "center",
                dataField: 'mfgProcesses',
                caption:   lang['MANUFACTURING_PROCESSES']
            },
            {
                alignment: "center",
                dataField: 'mfgInspMethods',
                caption:   lang['MANUFACTURING_INSPECTION_METHODS']
            },
            {
                alignment: "center",
                dataField: 'mfgLocation',
                caption:   lang['MANUFACTURING_LOCATION']
            },
            {
                alignment: "center",
                dataField: 'toolingMaterials',
                caption:   lang['TOOLING_MATERIALS']
            },
            {
                alignment: "center",
                dataField: 'naturalManMadeEvent',
                caption:   lang['NATURAL_MAN_MADE_EVENT']
            },
            {
                alignment: "center",
                dataField: 'productionLapse',
                caption:   lang['PRODUCTION_LAPSE']
            },
            {
                alignment: "center",
                dataField: 'faiOther',
                caption:   lang['OTHER']
            },
            {
                alignment: "center",
                dataField: 'supersededPartNumber',
                caption:   lang['SUPERSEDED_PART']
            },
            {
                alignment: "center",
                dataField: 'supersededPartRevision',
                caption:   lang['SUPERSEDED_PARTREV']
            },
            {
                alignment: "center",
                dataField: 'customerApprovalReq',
                caption:   lang['CUSTOMER_APPROVAL_REQUIRED']
            },
            {
                alignment: "center",
                dataField: 'customerEngEval',
                caption:   lang['CUSTOMER_ENGINEERING_EVALUATION']
            },
            {
                alignment: "center",
                dataField: 'customerOversightReq',
                caption:   lang['CUSTOMER_OVERSIGHT_REQUIRED']
            },
            {
                alignment: "center",
                dataField: 'revision',
                caption:   lang['REVISION']
            },
            {
                alignment: "center",
                dataField: 'whoModified',
                caption:   lang['REVISED_BY']
            },
            {
                alignment: "center",
                dataField: 'dateModified',
                caption:   lang['DATE_REVISED'],
                dataType:  "date",
                format:    "shortDateShortTime",
            }
        ];
        return columns;
    }    
}