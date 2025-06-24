// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { CustomElementAuditTrailRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementAuditTrailRequestDTO.model';
import { CustomElementCreateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementCreateRequestDTO.model';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';
import { FindCustomElementsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findCustomElementsRequestDTO.model';
import { GetCustomElementRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getCustomElementRequestDTO.model';
import { GetInventoryRecordForTransactionOutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getInventoryRecordForTransactionOutRequestDTO.model';
import { SfeSpcDataEntryUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sfeSpcDataEntryUpdateRequestDTO.model';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class DataSegmentDetailService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    customElementAuditTrail(params: CustomElementAuditTrailRequestDTO) {
        return this.angularDataService.customElementAuditTrail( params ).pipe(
            map(result => result.body)
        );
    }

    findCustomElement(params: FindCustomElementsRequestDTO) {
        return this.angularDataService.findCustomElement(params); // pipe has already been added inside the function
    }

    findCustomElementsPagination(params: FindCustomElementsRequestDTO) {
        return this.angularDataService.findCustomElementsPagination(params); // pipe has already been added inside the function
    }

    getInspectMachineFuncResponse(url?: string, params?: any) {
        return this.angularDataService.getInspectMachineFuncResponse(url, params); //* returns any
    }

    getInventoryItemNumberRecords(params: GetInventoryRecordForTransactionOutRequestDTO) {
        return this.angularDataService.getInventoryItemNumberRecords(params).pipe(
            map(result => result.body)
        );
    }

    getTimeLapseEventCustomElements(params: GetCustomElementRequestDTO) {
        return this.angularDataService.getCustomElementsByPkList(params).pipe(
            map(result => result.body)
        );
    }

    updateSaveSfeSpcDataEntry(params: SfeSpcDataEntryUpdateRequestDTO) {
        return this.angularDataService.updateSaveSfeSpcDataEntry(params).pipe(
            map(result => result.body)
        );
    }

    validateAssetNumberOrFamily(params: CustomElementCreateRequestDTO){
        return this.angularDataService.validateAssetNumberOrFamily(params).pipe(
            map(result => result.body)
        );
    }

    getHistoryGridColumns(lang: Map<string, string>, segmentTypeList: { id: string; name: string; }[]) {
        let columns: TipGridColumn[] = [
            {
                "alignment"     : 'center',
                "dataField"     : 'label',
                "caption"       : lang['SEGMENT_NAME']
            },
            {
                "alignment"     : 'center',
                "dataField"     : 'elementType',
                "caption"       : lang['SEGMENT_TYPE'],
                "cellTemplate"  : function (container, options) {
                    let cellElement = $(container);
                    let segmentType = segmentTypeList.find( x => x.id === options.data.elementType );
                    // container[0].innerText = segmentType ? segmentType.name : options.data.elementType;
                    cellElement[0].innerText = segmentType ? segmentType.name : options.data.elementType;
                }
            },
            {
                "alignment"     : 'center',
                "dataField"     : 'businessUnit',
                "caption"       : lang['BUSINESS_UNIT']
            },
            {
                "alignment"     : 'center',
                "dataField"     : 'revision',
                "caption"       : lang['REVISION']
            },
            {
                "alignment"     : 'center',
                "dataField"     : 'whoModified',
                "caption"       : lang['WHO_MODIFIED']
            },
            {
                "alignment"     : 'center',
                "dataField"     : 'dateModified',
                "caption"       : lang['DATE_MODIFIED'],
                "dataType"      : 'date'
            },
            {
                "alignment"     : 'center',
                "dataField"     : 'numMinValue',
                "caption"       : lang['NUMERIC_MINIMUM_VALUE']
            },
            {
                "alignment"     : 'center',
                "dataField"     : 'numMaxValue',
                "caption"       : lang['NUMERIC_MAXIMUM_VALUE']
            },
            {
                "alignment"     : 'center',
                "dataField"     : 'maxlength',
                "caption"       : lang['FIELD_SIZE']
            },
            {
                "alignment"     : 'center',
                "dataField"     : 'radioGroupOptions',
                "caption"       : lang['RADIO_GROUP_OPTIONS']
            },
            {
                "alignment"     : 'center',
                "dataField"     : 'dropDownOptions',
                "caption"       : lang['DROP_DOWN_OPTIONS']
            },
            {
                "alignment"     : 'center',
                "dataField"     : 'mruCapable',
                "caption"       : lang['MRU_CAPABLE']
            },
            {
                "alignment"     : 'center',
                "dataField"     : 'duration',
                "caption"       : lang['DURATION']
            },
        ];

        return columns;
    }

    getInvItemNumberGridColumns(lang: Map<string, string>) {
        let columns: TipGridColumn[] = [
            {
                "alignment"     : 'center',
                "dataField"     : 'inventoryItemNumber',
                "caption"       : lang['INVENTORY_ITEM_NUMBER']
            },
            {
                "alignment"     : 'center',
                "dataField"     : 'partNumber',
                "caption"       : lang['PART_NUMBER']
            },
            {
                "alignment"     : 'center',
                "dataField"     : 'partDesc',
                "caption"       : lang['DESCRIPTION']
            },
            {
                "alignment"     : 'center',
                "dataField"     : 'shelfLifeExpirationDate',
                "dataType"      : 'date',
                "caption"       : lang['SHELF_LIFE_EXPIRATION_DATE']
            },
            {
                "alignment"     : 'center',
                "dataField"     : 'revisedBy',
                "caption"       : lang['REVISED_BY']
            },
            {
                "alignment"     : 'center',
                "dataField"     : 'dateRevised',
                "caption"       : lang['DATE_REVISED']
            },
            {
                "alignment"     : 'center',
                "dataField"     : 'shelfLifeWipExpirationDate',
                "dataType"      : 'date',
                "caption"       : lang['SHELF_LIFE_WIP_EXPIRATION_DATE']
            },
        ];

        return columns;
    }

    getTimeLapseEventListColumns(lang: Map<string, string>, timeLapseRowLookUp: CustomElementDTO[]) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'label',
                "caption":   lang['SEGMENT_NAME'],
                "lookup":    {
                    "dataSource": function(options) {
                        return {
                            "store":  timeLapseRowLookUp,
                            "filter": options.data ? [ "elementType", "=", options.data.isFirstRow ? "datetime" : "timeLapseEvent" ] : null
                        };
                    },
                    "valueExpr":   "guiElementsPk",
                    "displayExpr": "label"
                },
                "setCellValue": function(rowData, value, currentRowData) {
                    if (value) {
                        let event = timeLapseRowLookUp.find(o => o.guiElementsPk == value);
                        rowData.elementsPk = value;
                        rowData.elementId = event.elementId;
                    }
                    this.defaultSetCellValue(rowData, value, currentRowData);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'elementType',
                "cssClass":           'readonly',
                "allowEditing":       false,
                "caption":            lang['SEGMENT_TYPE'],
                "calculateCellValue": function (data) {
                    let cellvalue = data.isFirstRow ? lang['DATE_AND_TIME'] : lang['TIME_LAPSE_EVENT']; //"Date & Time" : "Time Lapse Event";
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'warnPriorToFailure',
                "caption":            lang['WARN_PRIOR_TO_FAILURE'],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.warnPriorToFailure == 'T' || data.warnPriorToFailure == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'warnMinutes',
                "dataType":  'number',
                "caption":   lang['WARN_MINUTES']
            },
            {
                "alignment": 'center',
                "dataField": 'minDuration',
                "dataType":  'number',
                "caption":   lang['MINIMUM_DURATION'],
            },
            {
                "alignment":    'center',
                "dataField":    'maxDuration',
                "dataType":     'number',
                "caption":      lang['MAXIMUM_DURATION'],
                "setCellValue": function(rowData, value, currentRowData) {
                    this.defaultSetCellValue(rowData, value, currentRowData);
                }
            },
            {
                "alignment": 'center',
                "dataField": 'elementsPk',
                "dataType":  'number',
                "caption":   lang['ID'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'elementId',
                "dataType":  'number',
                "caption":   lang['ID'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'id',
                "dataType":  'number',
                "caption":   lang['ID'],
                "visible":   false,
                "sortOrder": 'asc',
                "sortIndex": 0
            }
        ];
        return columns;
    }
}
