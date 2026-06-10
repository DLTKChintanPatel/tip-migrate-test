import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class TcmHostInventoryListService {
    constructor(private angularDataService: AngularDataService) {
    }

    getHostInventoryList(params: QueryRequestDTO) {
        return this.angularDataService.getHostInventoryList(params).pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        return  [
            {
                "alignment": 'center',
                "dataField": 'sourceType',
                "dataType":  'string',
                "caption":   lang['TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'serialnum',
                "dataType":  'string',
                "caption":   lang['SERIAL_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'commonStockFl',
                "dataType":  'string',
                "caption":   lang['COMMON_STOCK_FLAG']
            },
            {
                "alignment": 'center',
                "dataField": 'expirationDate',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang['EXPIRATION_DATE']
            },
            {
                "alignment": 'center',
                "dataField": 'hostLastImportDate',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang['HOST_LAST_IMPORT_DATE']
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "dataType":  'string',
                "caption":   lang['HOST_ORGANIZATION']
            },
            {
                "alignment": 'center',
                "dataField": 'invAbbr',
                "dataType":  'string',
                "caption":   lang['INVENTORY_ABBREVIATIONS']
            },
            {
                "alignment": 'center',
                "dataField": 'locationDescription',
                "dataType":  'string',
                "caption":   lang['LOCATION_DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'locator',
                "dataType":  'string',
                "caption":   lang['LOCATOR']
            },
            {
                "alignment": 'center',
                "dataField": 'locatorId',
                "dataType":  'string',
                "caption":   lang['LOCATOR_ID']
            },
            {
                "alignment": 'center',
                "dataField": 'lotNumber',
                "dataType":  'string',
                "caption":   lang['LOT_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "dataType":  'string',
                "caption":   lang['PART_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "dataType":  'string',
                "caption":   lang['PART_DESCRIPTION']

            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "dataType":  'string',
                "caption":   lang['PART_REVISION']

            },
            {
                "alignment": 'center',
                "dataField": 'planningGroup',
                "dataType":  'string',
                "caption":   lang['PLANNING_GROUP']

            },
            {
                "alignment": 'center',
                "dataField": 'projectId',
                "dataType":  'string',
                "caption":   lang['PROJECT_ID']

            },
            {
                "alignment": 'center',
                "dataField": 'rack',
                "dataType":  'string',
                "caption":   lang['RACK']

            },
            {
                "alignment": 'center',
                "dataField": 'rawInv',
                "dataType":  'string',
                "caption":   lang['RAW_INVENTORY_ABBREVIATIONS']

            },
            {
                "alignment": 'center',
                "dataField": 'row',
                "dataType":  'string',
                "caption":   lang['ROW']

            },
            {
                "alignment": 'center',
                "dataField": 'subInv',
                "dataType":  'string',
                "caption":   lang['SUB_INVENTORY_ABBREVIATIONS']

            },
            {
                "alignment": 'center',
                "dataField": 'transactionQuantity',
                "dataType":  'number',
                "caption":   lang['QUANTITY']

            },
            {
                "alignment": 'center',
                "dataField": 'unitOfMeasure',
                "dataType":  'string',
                "caption":   lang['UNIT_OF_MEASURE']

            },
            {
                "alignment": 'center',
                "dataField": 'warehouse',
                "dataType":  'string',
                "caption":   lang['WAREHOUSE']

            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'number',
                "caption":   lang['BUSINESS_UNIT']

            },
            {
                "alignment": 'center',
                "dataField": 'comStockInv',
                "dataType":  'string',
                "caption":   lang['COM_STOCK_INVENTORY_ABBREVIATIONS']

            }];
    }
}