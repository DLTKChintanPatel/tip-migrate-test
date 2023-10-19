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
                "caption":   lang["NCSN"]
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "dataType":  'string',
                "caption":   lang["OPERATION_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "dataType":  'number',
                "caption":   lang["STEP_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "dataType":  'number',
                "caption":   lang["SUB_STEP_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "dataType":  'string',
                "caption":   lang["WORK_CENTER"]
            },
            {
                "alignment": 'center',
                "dataField": 'workCenterDesc',
                "dataType":  'string',
                "caption":   lang["WORK_CENTER_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncSupplier',
                "dataType":  'string',
                "caption":   lang["SUPPLIER"]
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "dataType":  'string',
                "caption":   lang["SITE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncNumber',
                "dataType":  'string',
                "sortOrder": 'asc',
                "caption":   lang["NC_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "dataType":  'string',
                "caption":   lang["SUPPLIER_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncType',
                "dataType":  'string',
                "caption":   lang["TYPE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncStatus',
                "dataType":  'string',
                "caption":   lang["STATUS"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncPartNumber',
                "dataType":  'string',
                "caption":   lang["PART_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'partDescription',
                "dataType":  'string',
                "caption":   lang["PART_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCreated',
                "dataType":  "datetime",
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_CREATED"]
            },
            {
                "name":      'delayHours',
                "alignment": 'center',
                "dataField": 'delayMin',
                "dataType":  'number',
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
                "dataType":  "datetime",
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["NC_DATE_CLOSED"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncSummary',
                "dataType":  'string',
                "caption":   lang["NC_SUMMARY"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncPo',
                "dataType":  'string',
                "caption":   lang["NC_PO"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncLn',
                "dataType":  'number',
                "caption":   lang["NC_PO_LN"]
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "dataType":  'number',
                "caption":   lang["RELEASE_NUM"]
            },

            {
                "alignment": 'center',
                "dataField": 'dateCheckedOut',
                "dataType":  "datetime",
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_CHECKED_OUT"],
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'checkedOutBy',
                "caption":   lang["CHECKED_OUT_BY"],
                "dataType":  'string',
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'dateCheckedIn',
                "dataType":  "datetime",
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_CHECKED_IN"],
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'checkedInBy',
                "dataType":  'string',
                "caption":   lang["CHECKED_IN_BY"],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'dateReleased',
                "dataType":  "datetime",
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_RELEASED"],
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'releasedBy',
                "dataType":  'string',
                "caption":   lang["RELEASED_BY"],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'checkedStatus',
                "dataType":  'string',
                "caption":   lang["PHYSICAL_ACCOUNTABILITY_STATUS"],
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'physicalAccountability',
                "dataType":  'string',
                "caption":   lang["PHYSICAL_ACCOUNTABILITY"],
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'ncLotQty',
                "dataType":  'number',
                "caption":   lang["LOT_QUANTITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncQtyNc',
                "dataType":  'number',
                "caption":   lang["QUANTITY_NC"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncWhoResp',
                "dataType":  'string',
                "caption":   lang["ASSIGNED_TO"]
            },
            {
                "alignment": 'center',
                "dataField": 'assignedToName',
                "dataType":  'string',
                "caption":   lang["ASSIGNED_TO_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncInspector',
                "dataType":  'string',
                "caption":   lang["AUTHOR"]
            },
            {
                "alignment": 'center',
                "dataField": 'authorName',
                "dataType":  'string',
                "caption":   lang["AUTHOR_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncPnRev',
                "dataType":  'string',
                "caption":   lang["PART_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncBuyer',
                "dataType":  'string',
                "caption":   lang["NC_BUYER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncRecNum',
                "dataType":  'string',
                "caption":   lang["RECEIVER_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "dataType":  'string',
                "caption":   lang["WORK_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncCommodity',
                "dataType":  'string',
                "caption":   lang["COMMODITY_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncFactoryCode',
                "dataType":  'string',
                "caption":   lang["FACTORY_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncLocation',
                "dataType":  'string',
                "caption":   lang["LOCATION_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncContract',
                "dataType":  'string',
                "caption":   lang["CONTRACT"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncPnCost',
                "dataType":  'number',
                "caption":   lang["NC_PN_COST"]
            },
            {
                "alignment": 'center',
                "dataField": 'partExtendedCost',
                "dataType":  'number',
                "caption":   lang["PART_EXTENDED_COST"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncProject',
                "dataType":  'string',
                "caption":   lang["PROJECT"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncProjectDesc',
                "dataType":  'string',
                "caption":   lang["PROJECT_DESC"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncPriority',
                "dataType":  'string',
                "caption":   lang["PRIORITY_RATING"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncProgramcode',
                "dataType":  'string',
                "caption":   lang["PROGRAM_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncRev',
                "dataType":  'string',
                "caption":   lang["REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "dataType":  'string',
                "caption":   lang["PLANNER"]
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "dataType":  'string',
                "caption":   lang["MANUFACTURER"]
            },
            {
                "alignment": 'center',
                "dataField": 'lastEscLoginid',
                "dataType":  'string',
                "caption":   lang["LAST_ESC_ID"]
            },
            {
                "alignment": 'center',
                "dataField": 'nextEscDate',
                "dataType":  "datetime",
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_NEXT_ESC_DUE"]
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "dataType":  'string',
                "caption":   lang["CUSTOMER_NUM"]
            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "dataType":  'string',
                "caption":   lang["CUSTOMER_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCca',
                "dataType":  "datetime",
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_NC_CCA"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDatePre',
                "dataType":  "datetime",
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_NC_PRE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateDis',
                "dataType":  "datetime",
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_DISPOSITIONED"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateAppr',
                "dataType":  "datetime",
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_APPROVED"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  "datetime",
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_MODIFIED"]
            },
            {
                "alignment": 'center',
                "dataField": 'dueDate',
                "dataType":  "date",
                "caption":   lang["DUE_DATE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDocumentPriority',
                "dataType":  'string',
                "caption":   lang["NC_DOCUMENT_PRIORITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'customerNcnumber',
                "dataType":  'string',
                "caption":   lang["CUSTOMER_NC_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncFailChain',
                "dataType":  'string',
                "caption":   lang["FAIL_CHAIN"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncFailChainLvl',
                "dataType":  'number',
                "caption":   lang["FAIL_CHAIN_LEVEL"]
            },
            {
                "alignment": 'center',
                "dataField": 'binLocationCode',
                "dataType":  'string',
                "caption":   lang["BIN_LOCATION_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'lotNumber',
                "dataType":  'string',
                "caption":   lang["LOT_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'productGroup',
                "dataType":  'string',
                "caption":   lang["PRODUCT_GROUP"]
            },
            {
                "alignment": 'center',
                "dataField": 'productSubgroup',
                "dataType":  'string',
                "caption":   lang["PRODUCT_SUB_GROUP"]
            },
            {
                "alignment": 'center',
                "dataField": 'owner',
                "dataType":  'string',
                "caption":   lang["OWNER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncQtyInsp',
                "dataType":  'number',
                "caption":   lang["INSPECTED_QUANTITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncEndItemSn',
                "dataType":  'string',
                "caption":   lang["END_ITEM_SN"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncModelNumber',
                "dataType":  'string',
                "caption":   lang["NC_MODEL_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncHold',
                "dataType":  'string',
                "caption":   lang["NC_ON_HOLD"]
            },
            {
                "alignment": 'center',
                "dataField": 'assetNumber',
                "dataType":  'string',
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
