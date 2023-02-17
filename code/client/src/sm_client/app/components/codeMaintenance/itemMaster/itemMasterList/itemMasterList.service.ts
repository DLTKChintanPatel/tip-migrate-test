import {Injectable} from "@angular/core";
import {AngularDataService} from "../../../../common/dataservice/angularDataService.service";
import {CustomerMasterSaveGeneralRequestDTO} from "../../../../common/dataservice/dto/customerMasterSaveGeneralRequestDTO.model";
import {map} from "rxjs/operators";
import {SaveItemMasterMassUpdateRequestDTO} from "../../../../common/dataservice/dto/saveItemMasterMassUpdateRequestDTO.model";
import {TipGridColumn} from "../../../tipBasicComponents/grid/grid.types";
import {getBUObjectRequestDTO} from "../../../../common/dataservice/dto/getBUObjectRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class ItemMasterListService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    massUpdateItemMaster(params: SaveItemMasterMassUpdateRequestDTO) {
        return this.angularDataService.massUpdateItemMaster(params).pipe(
            map(response => response.body)
        );
    }
    getBUObject(params: getBUObjectRequestDTO) {
        return this.angularDataService.getBUObject(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang['PART_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
            {
                "alignment": 'center',
                "dataField": 'partIsOnHold',
                "caption":   lang['ON_HOLD']
            },
            {
                "alignment": 'center',
                "dataField": 'mslLevel',
                "caption":   lang['MOISTURE_SENSITIVITY_LEVEL']
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang['PART_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'partCriticalityCode',
                "caption":   lang['PART_CRITICALITY_CODE']
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToFracas',
                "caption":            lang['APPLIES_TO_FRACAS'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    return (data.appliesToFracas == 'T' || data.appliesToFracas == true);
                },
            },
            {
                "alignment": 'center',
                "dataField": 'unitOfMeasure',
                "caption":   lang['UNIT_OF_MEASURE']
            },
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   lang['COMMODITY_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'classCode',
                "caption":   lang['ITEM_CLASS_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'invCode',
                "caption":   lang['INVENTORY_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   lang['PART_GROUP']
            },
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   lang['FACTORY_CODE'],

            },
            {
                "alignment": 'center',
                "dataField": 'routeCodeSn',
                "caption":   lang['ROUTE_CODE'],

            },
            {
                "alignment": 'center',
                "dataField": 'routeNumber',
                "caption":   lang['ROUTE_NUMBER'],

            },
            {
                "alignment": 'center',
                "dataField": 'partBuyer',
                "caption":   lang['BUYER'],

            },
            {
                "alignment": 'center',
                "dataField": 'partPlanner',
                "caption":   lang['PLANNER'],
            },
            {
                "alignment": 'center',
                "dataField": 'prodGroup',
                "caption":   lang['PRODUCT_GROUP'],
            },
            {
                "alignment": 'center',
                "dataField": 'productSubgroup',
                "caption":   lang['PRODUCT_SUB_GROUP'],
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLife',
                "caption":   lang['SHELF_LIFE_DAYS']
            },
            {
                "alignment": 'center',
                "dataField": 'patternNumber',
                "caption":   lang['SN_PATTERN_FORMAT']
            },
            {
                "alignment": 'center',
                "dataField": 'classKDefectLimit',
                "caption":   lang['CLASS_K_DEFECT_LIMIT'],
                "width":     192
            },
            {
                "alignment": 'center',
                "dataField": 'excessiveReworkLimit',
                "caption":   lang['EXCESSIVE_REWORK_LIMIT'],
                "width":     166
            },
            {
                "alignment": 'center',
                "dataField": 'excessiveDeliddingLimit',
                "caption":   lang['EXCESSIVE_DELIDDING_LIMIT'],
                "width":     160
            },
            {
                "alignment": 'center',
                "dataField": 'tariffCode',
                "caption":   lang['TARIFF_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['WHO_MODIFIED'],
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang['DATE_MODIFIED'],
                "dataType":  "date"
            },
            {
                "alignment": 'center',
                "dataField": 'modelNumber',
                "caption":   lang['END_USE_PART_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'endUsePartModelNumberLoginId',
                "caption":   lang['END_USE_PART_MODEL_NUMBER_LOGIN_ID']
            },
            {
                "alignment": 'center',
                "dataField": 'designAuthority',
                "caption":   lang['DESIGN_AUTHORITY']
            },
            {
                "alignment":          'center',
                "dataField":          'traceBySerialNumber',
                "caption":            lang['TRACE_BY_SERIAL_NUMBER'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    return (data.traceBySerialNumber == 'T' || data.traceBySerialNumber == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'traceByLotCode',
                "caption":            lang['TRACE_BY_LOT_CODE'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    return (data.traceByLotCode == 'T' || data.traceByLotCode == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'traceByDateCode',
                "caption":            lang['TRACE_BY_DATE_CODE'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    return (data.traceByDateCode == 'T' || data.traceByDateCode == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'traceByReceiverNumber',
                "caption":            lang['TRACE_BY_RECEIVER_NUMBER'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    return (data.traceByReceiverNumber == 'T' || data.traceByReceiverNumber == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'traceByHeatCode',
                "caption":            lang['TRACE_BY_HEAT_CODE'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    return (data.traceByHeatCode == 'T' || data.traceByHeatCode == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'traceByTraceCode',
                "caption":            lang['TRACE_BY_TRACE_CODE'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    return (data.traceByTraceCode == 'T' || data.traceByTraceCode == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'traceByWorkOrder',
                "caption":            lang['TRACE_BY_WORK_ORDER'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    return (data.traceByWorkOrder == 'T' || data.traceByWorkOrder == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'traceByUid',
                "caption":            lang['TRACE_BY_UID'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    return (data.traceByUid == 'T' || data.traceByUid == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'itemMake',
                "caption":            lang['ITEM_MAKE'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    return (data.itemMake == 'T' || data.itemMake == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'itemBuy',
                "caption":            lang['ITEM_BUY'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    return (data.itemBuy == 'T' || data.itemBuy == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'itemCfeGfe',
                "caption":            lang['ITEM_CFE_GFE'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    return (data.itemCfeGfe == 'T' || data.itemCfeGfe == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'inspRequired',
                "caption":            lang['INSP_REQUIRED'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    return (data.inspRequired == 'T' || data.inspRequired == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'riPlanningRequired',
                "caption":            lang['RI_PLANNING_REQUIRED'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    return (data.riPlanningRequired == 'T' || data.riPlanningRequired == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'autoGenSerialNumber',
                "caption":            lang['AUTO_GEN_SERIAL_NUMBER'],
                "calculateCellValue": function ( data ) {
                    let cellvalue = "";
                    if (data.autoGenSerialNumber == "O") {
                        cellvalue = "Off";
                    } else if (data.autoGenSerialNumber == "S") {
                        cellvalue = "From Screen";
                    } else if (data.autoGenSerialNumber == "I") {
                        cellvalue = "From Interface";
                    }
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'startingSerialNumber',
                "caption":   lang['STARTING_SERIAL_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'lastSerialNumberUsed',
                "caption":   lang['LAST_SERIAL_NUMBER_USED']
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumberUniqueness',
                "caption":   lang['SERIAL_NUMBER_UNIQUENESS']
            },
            {
                "alignment":          'center',
                "dataField":          'proprietary',
                "caption":            lang['PROPRITARY_EXPORT_RESTRICTED'],
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    return (data.proprietary == 'T' || data.proprietary == true);
                },
            },
            {
                "alignment": 'center',
                "dataField": 'countryCode',
                "caption":   lang['COUNTRY_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'drawingNumber',
                "caption":   lang['DRAWING_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'lineReplaceableUnit',
                "caption":   lang['LINE_REPLACEABLE_UNIT']
            },
            {
                "alignment":          'center',
                "dataField":          'configurationRequired',
                "caption":            lang['CONFIGURATION_REQUIRED'],
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    return (data.configurationRequired == 'T' || data.configurationRequired == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'prvntWoCloseOpenIp',
                "caption":            lang['PREVENT_ASSOCIATED_WORK_ORDER_FROM_BEING_CLOSED_IF_OPEN_IP_TRANSACTION_EXIST'],
                "width":              216,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    return (data.prvntWoCloseOpenIp == 'T' || data.prvntWoCloseOpenIp == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'prvntWoCloseOpenNc',
                "caption":            lang['PREVENT_ASSOCIATED_WORK_ORDER_FROM_BEING_CLOSED_IF_OPEN_NCS_EXIST'],
                "width":              205,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    return (data.prvntWoCloseOpenNc == 'T' || data.prvntWoCloseOpenNc == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'prvntWoCloseMissingConfig',
                "caption":            lang['PREVENT_ASSOCIATED_WORK_ORDER_FROM_BEING_CLOSED_IF_PART_REQUIRES_A_CONFIGURATION_AND_NONE_EXIST'],
                "width":              252,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    return (data.prvntWoCloseMissingConfig == 'T' || data.prvntWoCloseMissingConfig == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'prvntWoCloseIncompConfig',
                "caption":            lang['PREVENT_ASSOCIATED_WORK_ORDER_FROM_BEING_CLOSED_IF_INCOMPLETE_CONFIGURATIONS_EXIST'],
                "width":              232,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    return (data.prvntWoCloseIncompConfig == 'T' || data.prvntWoCloseIncompConfig == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'prvntWoCloseDeviceConfig',
                "caption":            lang['PREVENT_ASSOCIATED_WORK_ORDER_FROM_BEING_CLOSED_IF_DEVICE_APPROVAL_IS_NOT_COMPLETED'],
                "width":              212,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    return (data.prvntWoCloseDeviceConfig == 'T' || data.prvntWoCloseDeviceConfig == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'prvntWoCloseRoutedQty',
                "caption":            lang['PREVENT_ASSOCIATED_WORK_ORDER_FROM_BEING_CLOSED_IF_EACH_ROUTED_OPERATION_CODE_DOES_NOT_HAVE_FULL_ORDER_QUANTITY_COMPLETE'],
                "width":              287,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    return (data.prvntWoCloseRoutedQty == 'T' || data.prvntWoCloseRoutedQty == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'traceByShelfLife',
                "caption":            lang['TRACE_BY_SHELF_LIFE'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    return (data.traceByShelfLife == 'T' || data.traceByShelfLife == true);
                },
            },
            {
                "alignment": 'center',
                "dataField": 'lifeCycleDuration',
                "caption":   lang['LIFE_CYCLE_DURATION'],
            },
            {
                "alignment":          'center',
                "dataField":          'timeControlledItem',
                "caption":            lang['TIME_CONTROLLED_ITEM'],
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    return (data.timeControlledItem == 'T' || data.timeControlledItem == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'softwareRequired',
                "caption":            lang['SOFTWARE_REQUIRED'],
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    return (data.softwareRequired == 'T' || data.softwareRequired == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'hazmatControlled',
                "caption":            lang['HAZMAT_CONTROLLED'],
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    return (data.hazmatControlled == 'T' || data.hazmatControlled == true);
                },
            },
            {
                "alignment": 'center',
                "dataField": 'msdsNumber',
                "caption":   lang['MSDS_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'nationalStockNumber',
                "caption":   lang['NATIONAL_STOCK_NUMBER']
            },
            {
                "alignment":          'center',
                "dataField":          'softwareType',
                "caption":            lang['SOFTWARE_TYPE'],
                "calculateCellValue": function ( data ) {
                    let cellvalue = "";
                    if (data.softwareType == "N") {
                        cellvalue = lang['N_A'];
                    } else if (data.softwareType == "C") {
                        cellvalue = lang['CSC'];
                    } else if (data.softwareType == "I") {
                        cellvalue = lang['CSCI'];
                    }
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'itemType',
                "caption":            lang['ITEM_TYPE'],
                "calculateCellValue": function ( data ) {
                    let cellvalue = "";
                    if (data.itemType == "E") {
                        cellvalue = lang['ENGINEERING'];
                    } else if (data.itemType == "M") {
                        cellvalue = lang['MANUFACTURING'];
                    } else if (data.itemType == "P") {
                        cellvalue = lang['PHANTOM'];
                    } else if (data.itemType == "R") {
                        cellvalue = lang['REPAIR'];
                    }
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'cotsItem',
                "caption":   lang['COTS_ITEM']
            },
            {
                "alignment":          'center',
                "dataField":          'promptCustSnInfo',
                "caption":            lang['PROMPT_FOR_CUSTOMER_SN_INFO_DURING_SERIAL_NUMBER_ASSIGNMENT'],
                "width":              205,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    return (data.promptCustSnInfo == 'T' || data.promptCustSnInfo == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'allowQtyGreaterThanOne',
                "caption":            lang['ALLOW_QUANTITIES_GREATER_THAN_ONE'],
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    return (data.allowQtyGreaterThanOne == 'T' || data.allowQtyGreaterThanOne == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'manageByAssetNumber',
                "caption":            lang['MANAGE_BY_ASSET_NUMBER'],
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    return (data.manageByAssetNumber == 'T' || data.manageByAssetNumber == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'externallyManaged',
                "caption":            lang['EXTERNALLY_MANAGED'],
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    return (data.externallyManaged == 'T' || data.externallyManaged == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'customerReportable',
                "caption":            lang['CUSTOMER_REPORTABLE'],
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    return (data.customerReportable == 'T' || data.customerReportable == true);
                },
            },
            {
                "alignment": 'center',
                "dataField": 'receivingOpportunityCount',
                "caption":   lang['RECEIVING_OPPORUNITY_COUNT']
            },
            {
                "alignment":          'center',
                "dataField":          'suppressMatAllocToHost',
                "caption":            lang['SUPPRESS_MATERIAL_ALLOCATION_TO_HOST'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    return (data.suppressMatAllocToHost == 'T' || data.suppressMatAllocToHost == true);
                },
            },

        ];
        return columns;
    }

}