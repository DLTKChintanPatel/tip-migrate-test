// LINT_TAG FA77B40B79E7720941C64EA1555AE236BDB5D3919458A03426E588F8000839E7
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { NcMultipleNcsnRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncMultipleNcsnRequestDTO.model";
import { NcTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeRequestDTO.model";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { ValidateApprovedGrpRequestDTO } from "src/sm_client/app/common/dataservice/dto/validateApprovedGrpRequestDTO.model";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";
import { MassRecordLockRequestDTO } from "src/sm_client/app/common/dataservice/dto/massRecordLockRequestDTO.model";

@Injectable({
    providedIn: "root"
})
export class NcListService {
    constructor(private angularDataService: AngularDataService) {
    }

    validateApprovedGrp(param: ValidateApprovedGrpRequestDTO) {
        return this.angularDataService.validateApprovedGrp(param).pipe(map(result => result.body));
    }

    queryNcList(param: QueryRequestDTO) {
        return this.angularDataService.queryNcList(param).pipe(map(result => result.body));
    }

    nonconformanceGetNcType(param: NcTypeRequestDTO) {
        return this.angularDataService.nonconformanceGetNcType(param).pipe(map(result => result.body));
    }

    updateNcPhysicalAccountability(param: NcMultipleNcsnRequestDTO) {
        return this.angularDataService.updateNcPhysicalAccountability(param).pipe(map(result => result.body));
    }

    massLockRecords(params: MassRecordLockRequestDTO) {
        return this.angularDataService.massLockRecords(params);
    }

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'ncsn',
                "dataType":  'number',
                "dbField":    ['NCSN'],
                "caption":   lang["NCSN"]
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "dataType":  'string',
                "dbField":    ['OPERATION_CODE'],
                "caption":   lang["OPERATION_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "dataType":  'number',
                "dbField":    ['STEP_ORDER'],
                "caption":   lang["STEP_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "dataType":  'number',
                "dbField":    ['SUB_STEP_ORDER'],
                "caption":   lang["SUB_STEP_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "dataType":  'string',
                "dbField":    ['WORK_CENTER'],
                "caption":   lang["WORK_CENTER"]
            },
            {
                "alignment": 'center',
                "dataField": 'workCenterDesc',
                "dataType":  'string',
                "dbField":    ['WC_DESC'],
                "caption":   lang["WORK_CENTER_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncSupplier',
                "dataType":  'string',
                "dbField":    ['NC_SUPPLIER'],
                "caption":   lang["SUPPLIER"]
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "dataType":  'string',
                "dbField":    ['SITE_CODE'],
                "caption":   lang["SITE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncNumber',
                "dataType":  'string',
                "dbField":    ['NCNUMBER'],
                "sortOrder": 'asc',
                "caption":   lang["NC_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "dataType":  'string',
                "dbField":    ['V_NAME'],
                "caption":   lang["SUPPLIER_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncType',
                "dataType":  'string',
                "dbField":    ['NC_TYPE'],
                "caption":   lang["TYPE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncStatus',
                "dataType":  'string',
                "dbField":    ['NC_STATUS'],
                "caption":   lang["STATUS"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncPartNumber',
                "dataType":  'string',
                "dbField":    ['NC_PN'],
                "caption":   lang["PART_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'partDescription',
                "dataType":  'string',
                "dbField":    ['PART_DESC'],
                "caption":   lang["PART_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCreated',
                "dataType":  "date",
                "dbField":    ['NC_DATE_CREAT'],
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_CREATED"]
            },
            {
                "name":      'delayHours',
                "alignment": 'center',
                "dataField": 'delayMin',
                "dataType":  'number',
                "dbField":    ['DELAY_MIN'],
                "caption":   lang["DELAY_HOURS"],
                "format":    {
                    "formatter": (value: number) => {
                        let hours = Math.trunc(value / 60);
                        let mins = value % 60;
                        return hours + " " + lang["HOUR_ABBREV"] + " " + mins + " " + lang["MIN_ABBREV"];
                    }
                }
            },
            {
                "name":      'delayDays',
                "alignment": 'center',
                "dataField": 'delayMin',
                "dataType":  'number',
                "dbField":    ['DELAY_MIN'],
                "caption":   lang["DELAY_DAYS"],
                "format":    {
                    "formatter": (value: number) => {
                        let days = Math.trunc(value / (24 * 60));
                        let remmin = value - (days * 24 * 60);
                        let dayHours = Math.round(remmin / 60);
                        return days + " " + lang["DAY_ABBREV"] + " " + dayHours + " " + lang["HOUR_ABBREV"];
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateClosed',
                "dataType":  "date",
                "dbField":    ['NC_DATE_CLS'],
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["NC_DATE_CLOSED"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncSummary',
                "dataType":  'string',
                "dbField":    ['NC_SUMMARY'],
                "caption":   lang["NC_SUMMARY"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncPo',
                "dataType":  'string',
                "dbField":    ['NC_PO'],
                "caption":   lang["NC_PO"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncLn',
                "dataType":  'number',
                "dbField":    ['NC_LN'],
                "caption":   lang["NC_PO_LN"]
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "dataType":  'number',
                "dbField":    ['RELEASE_NUM'],
                "caption":   lang["RELEASE_NUM"]
            },

            {
                "alignment": 'center',
                "dataField": 'dateCheckedOut',
                "dataType":  "date",
                "dbField":    ['DATE_CHECKED_OUT'],
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_CHECKED_OUT"],
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'checkedOutBy',
                "caption":   lang["CHECKED_OUT_BY"],
                "dataType":  'string',
                "dbField":    ['CHECKED_OUT_BY'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'dateCheckedIn',
                "dataType":  "date",
                "dbField":    ['DATE_CHECKED_IN'],
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_CHECKED_IN"],
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'checkedInBy',
                "dataType":  'string',
                "dbField":    ['CHECKED_IN_BY'],
                "caption":   lang["CHECKED_IN_BY"],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'dateReleased',
                "dataType":  "date",
                "dbField":    ['DATE_RELEASED'],
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_RELEASED"],
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'releasedBy',
                "dataType":  'string',
                "dbField":    ['RELEASED_BY'],
                "caption":   lang["RELEASED_BY"],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'checkedStatus',
                "dataType":  'string',
                "dbField":    ['CHECKED_STATUS'],
                "caption":   lang["PHYSICAL_ACCOUNTABILITY_STATUS"],
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'physicalAccountability',
                "dataType":  'string',
                "dbField":    ['PHYSICAL_ACCOUNTABILITY'],
                "caption":   lang["PHYSICAL_ACCOUNTABILITY"],
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'ncLotQty',
                "dataType":  'number',
                "dbField":    ['NC_LOT_QTY'],
                "caption":   lang["LOT_QUANTITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncQtyNc',
                "dataType":  'number',
                "dbField":    ['NC_QTY_NC'],
                "caption":   lang["QUANTITY_NC"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncWhoResp',
                "dataType":  'string',
                "dbField":    ['NC_WHO_RESP'],
                "caption":   lang["ASSIGNED_TO"]
            },
            {
                "alignment": 'center',
                "dataField": 'assignedToName',
                "dataType":  'string',
                "dbField":   ['ASSIGNED_TO_FIRSTNAME', 'ASSIGNED_TO_LASTNAME'],
                "caption":   lang["ASSIGNED_TO_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncInspector',
                "dataType":  'string',
                "dbField":    ['NC_INSPECTOR'],
                "caption":   lang["AUTHOR"]
            },
            {
                "alignment": 'center',
                "dataField": 'authorName',
                "dataType":  'string',
                "dbField":    ['AUTHOR_FIRSTNAME', 'AUTHOR_LASTNAME'],
                "caption":   lang["AUTHOR_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncPnRev',
                "dataType":  'string',
                "dbField":    ['NC_PN_REV'],
                "caption":   lang["PART_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncBuyer',
                "dataType":  'string',
                "dbField":    ['NC_BUYER'],
                "caption":   lang["NC_BUYER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncRecNum',
                "dataType":  'string',
                "dbField":    ['NC_REC_NUM'],
                "caption":   lang["RECEIVER_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "dataType":  'string',
                "dbField":    ['WORK_ORDER'],
                "caption":   lang["WORK_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncCommodity',
                "dataType":  'string',
                "dbField":    ['NC_COMMODITY'],
                "caption":   lang["COMMODITY_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncFactoryCode',
                "dataType":  'string',
                "dbField":    ['NC_FACTORY_CODE'],
                "caption":   lang["FACTORY_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncLocation',
                "dataType":  'string',
                "dbField":    ['NC_LOCATION'],
                "caption":   lang["LOCATION_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncContract',
                "dataType":  'string',
                "dbField":    ['NC_CONTRACT'],
                "caption":   lang["CONTRACT"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncPnCost',
                "dataType":  'number',
                "dbField":    ['NC_PN_COST'],
                "caption":   lang["NC_PN_COST"]
            },
            {
                "alignment": 'center',
                "dataField": 'partExtendedCost',
                "dataType":  'number',
                "dbField":   ["PART_EXTENDED_COST"],
                "caption":   lang["PART_EXTENDED_COST"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncProject',
                "dataType":  'string',
                "dbField":   ["NC_PROJECT"],
                "caption":   lang["PROJECT"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncProjectDesc',
                "dataType":  'string',
                "dbField":   ["PROJECT_DESC"],
                "caption":   lang["PROJECT_DESC"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncPriority',
                "dataType":  'string',
                "dbField":   ["NC_PRIORITY"],
                "caption":   lang["PRIORITY_RATING"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncProgramcode',
                "dataType":  'string',
                "dbField":   ["NC_PROGRAMCODE"],
                "caption":   lang["PROGRAM_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncRev',
                "dataType":  'string',
                "dbField":   ["NC_REV"],
                "caption":   lang["REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "dataType":  'string',
                "dbField":   ["PLANNER"],
                "caption":   lang["PLANNER"]
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "dataType":  'string',
                "dbField":   ["MANUFACTURER"],
                "caption":   lang["MANUFACTURER"]
            },
            {
                "alignment": 'center',
                "dataField": 'lastEscLoginid',
                "dataType":  'string',
                "dbField":   ["LAST_ESC_LOGINID"],
                "caption":   lang["LAST_ESC_ID"]
            },
            {
                "alignment": 'center',
                "dataField": 'nextEscDate',
                "dataType":  "date",
                "dbField":   ["NEXT_ESC_DATE"],
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_NEXT_ESC_DUE"]
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "dataType":  'string',
                "dbField":   ["CUSTOMER_NUMBER"],
                "caption":   lang["CUSTOMER_NUM"]
            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "dataType":  'string',
                "dbField":   ["CUSTOMER_NAME"],
                "caption":   lang["CUSTOMER_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCca',
                "dataType":  "date",
                "dbField":   ["NC_DATE_CCA"],
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_NC_CCA"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDatePre',
                "dataType":  "date",
                "dbField":   ["NC_DATE_PRE"],
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_NC_PRE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateDis',
                "dataType":  "date",
                "dbField":   ["NC_DATE_DIS"],
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_DISPOSITIONED"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateAppr',
                "dataType":  "date",
                "dbField":   ["NC_DATE_APPR"],
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_APPROVED"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  "date",
                "dbField":   ["DATE_MODIFIED"],
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_MODIFIED"]
            },
            {
                "alignment": 'center',
                "dataField": 'dueDate',
                "dataType":  "date",
                "dbField":   ["DUE_DATE"],
                "caption":   lang["DUE_DATE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDocumentPriority',
                "dataType":  'string',
                "dbField":   ["NC_DOCUMENT_PRIORITY"],
                "caption":   lang["NC_DOCUMENT_PRIORITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'customerNcnumber',
                "dataType":  'string',
                "dbField":   ["CUSTOMER_NCNUMBER"],
                "caption":   lang["CUSTOMER_NC_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncFailChain',
                "dataType":  'string',
                "dbField":   ["NC_FAIL_CHAIN"],
                "caption":   lang["FAIL_CHAIN"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncFailChainLvl',
                "dataType":  'number',
                "dbField":   ["NC_FAIL_CHAIN_LVL"],
                "caption":   lang["FAIL_CHAIN_LEVEL"]
            },
            {
                "alignment": 'center',
                "dataField": 'binLocationCode',
                "dataType":  'string',
                "dbField":   ["BIN_LOCATION_CODE"],
                "caption":   lang["BIN_LOCATION_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'lotNumber',
                "dataType":  'string',
                "dbField":   ["LOT_NUMBER"],
                "caption":   lang["LOT_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'productGroup',
                "dataType":  'string',
                "dbField":   ["PRODUCT_GROUP"],
                "caption":   lang["PRODUCT_GROUP"]
            },
            {
                "alignment": 'center',
                "dataField": 'productSubgroup',
                "dataType":  'string',
                "dbField":   ["PRODUCT_SUBGROUP"],
                "caption":   lang["PRODUCT_SUB_GROUP"]
            },
            {
                "alignment": 'center',
                "dataField": 'owner',
                "dataType":  'string',
                "dbField":   ["OWNER"],
                "caption":   lang["OWNER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncQtyInsp',
                "dataType":  'number',
                "dbField":   ["NC_QTY_INSP"],
                "caption":   lang["INSPECTED_QUANTITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncEndItemSn',
                "dataType":  'string',
                "dbField":   ["NC_END_ITEM_SN"],
                "caption":   lang["END_ITEM_SN"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncModelNumber',
                "dataType":  'string',
                "dbField":   ["NC_MODEL_NUMBER"],
                "caption":   lang["NC_MODEL_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncHold',
                "dataType":  'string',
                "dbField":   ["IS_ON_HOLD"],
                "caption":   lang["NC_ON_HOLD"]
            },
            {
                "alignment": 'center',
                "dataField": 'assetNumber',
                "dataType":  'string',
                "dbField":   ["ASSET_NUMBER"],
                "caption":   lang["ASSET_NUMBER"]
            }
        ];
        return columns;
    }

    getNcTypeListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'typeCode',
                "dataType":  'string',
                "caption":   lang["NC_TYPE"]
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "dataType":  'string',
                "caption":   lang["NC_TYPE_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'typeSrClass',
                "dataType":  'string',
                "caption":   lang["TYPE_CLASSIFICATION"]
            }
        ];
        return columns;
    }
}
