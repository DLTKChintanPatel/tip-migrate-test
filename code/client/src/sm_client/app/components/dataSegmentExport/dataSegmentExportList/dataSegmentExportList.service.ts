'use strict';
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
import { Injectable } from '@angular/core';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from 'rxjs/operators';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class DataSegmentExportListService {
    constructor (private angularDataService: AngularDataService) {}

    getDataSegmentExportListing(params: QueryRequestDTO) { 
        return this.angularDataService.getDataSegmentExportListing(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [{
                alignment: 'center',
                dataField: 'workOrder',
                caption:   lang["WORK_ORDER"]
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption:   lang["PART_NUMBER"]
            },
            {
                alignment: 'center',
                dataField: 'partRev',
                caption:   lang["PART_REVISION"]
            },
            {
                alignment: 'center',
                dataField: 'routingRevision',  // TFS-2506375: Renamed from mrpRouteRev
                caption:   lang["ROUTING_REVISION"]
            },
            {
                alignment: 'center',
                dataField: 'alternate',
                caption:   lang["ALTERNATE"]
            },
            {
                alignment: 'center',
                dataField: 'stepOrder',
                caption:   lang["STEP_ORDER"]
            },
            {
                alignment: 'center',
                dataField: 'stepOrderDesc',
                caption:   lang["STEP_ORDER_DESCRIPTION"]
            },
            {
                alignment: 'center',
                dataField: 'stepOrderSub',
                caption:   lang["SUB_STEP_ORDER"]
            },
            {
                alignment: 'center',
                dataField: 'operationCode',
                caption:   lang["OPERATION_CODE"]
            },
            {
                alignment: 'center',
                dataField: 'operationDesc',
                caption:   lang["OPERATION_DESC"]
            },
            {
                alignment: 'center',
                dataField: 'snTransHistSnsn',
                dataType:  'number',
                caption:   lang["TRANSACTION_SN"]
            },
            {
                alignment: 'center',
                dataField: 'serialNum',
                caption:   lang["SERIAL_NUMBER"]
            },
            {
                alignment: 'center',
                dataField: 'lotCode',
                caption:   lang["LOT_CODE"]
            },
            {
                alignment: 'center',
                dataField: 'operator',
                caption:   lang["OPERATOR"]
            },
            {
                alignment: 'center',
                dataField: 'opDateTime',
                dataType:  'date',
                caption:   lang["DATE_OPERATION"]
            },
            {
                alignment: 'center',
                dataField: 'workShift',
                caption:   lang["WORK_SHIFT"]
            },
            {
                alignment: 'center',
                dataField: 'deviceId',
                caption:   lang["DEVICE_ID"]
            },
            {
                alignment: 'center',
                dataField: 'elementType',
                caption:   lang["SEGMENT_TYPE"]
            },
            {
                alignment: 'center',
                dataField: 'elementLabel',
                caption:   lang["SEGMENT_NAME"]
            },
            {
                alignment: 'center',
                dataField: 'defaultSegmentLabel',
                caption:   lang["SEGMENT_LABEL"]
            },
            {
                alignment: 'center',
                dataField: 'elementRevision',
                caption:   lang["DATA_SEGMENT_REVISION"]
            },
            {
                alignment: 'center',
                dataField: 'recordAssetAssetFam',
                caption:   lang["DATA_SEGMENT_ASSET_FAMILY"]
            },
            {
                alignment: 'center',
                dataField: 'recordAssetAssetNum',
                caption:   lang["DATA_SEGMENT_ASSET_NUMBER"]
            },
            {
                alignment:  'center',
                dataField:  'inputTxt',
                caption:    lang["DATA_SEGMENT_TEXT_VALUE,"],
                encodeHtml: false
            },
            {
                alignment: 'center',
                dataField: 'checkboxTxt',
                caption:   lang["DATA_SEGMENT_CHECKBOX_VALUE"]
            },
            {
                alignment: 'center',
                dataField: 'dateDate',
                dataType:  'date',
                caption:   lang["DATA_SEGMENT_DATE_VALUE"]
            },
            {
                alignment: 'center',
                dataField: 'datetimewithstampDate',
                dataType:  'datetime',
                caption:   lang["DATA_SEGMENT_DATE_TIME_VALUE"]
            },
            {
                alignment: 'center',
                dataField: 'numberNum',
                caption:   lang["DATA_SEGMENT_NUMERIC_VALUE"]
            },
            {
                alignment: 'center',
                dataField: 'dropdownTxt',
                caption:   lang["DATA_SEGMENT_DROPDOWN_SELECT_VALUE"]
            },
            {
                alignment: 'center',
                dataField: 'radiogroupTxt',
                caption:   lang["DATA_SEGMENT_RADIO_OPTION_VALUE"]
            },
            {
                alignment: 'center',
                dataField: 'customTolMin',
                caption:   lang["DATA_SEGMENT_CUSTOM_TOLERANCE_MIN"]
            },
            {
                alignment: 'center',
                dataField: 'customTolMax',
                caption:   lang["DATA_SEGMENT_CUSTOM_TOLERANCE_MAX"]
            },
            {
                alignment: 'center',
                dataField: 'customTestName',
                caption:   lang["DATA_SEGMENT_CUSTOM_TEST_NAME"]
            },
            {
                alignment: 'center',
                dataField: 'customRetrievalMethod',
                caption:   lang["DATA_SEGMENT_CUSTOM_RETRIEVAL_METHOD"]
            },
            {
                alignment: 'center',
                dataField: 'customValue',
                caption:   lang["DATA_SEGMENT_CUSTOM_VALUE"]
            },
            {
                alignment: 'center',
                dataField: 'customValueDesc',
                caption:   lang["DATA_SEGMENT_CUSTOM_VALUE_DESCRIPTION"]
            },
            {
                alignment: 'center',
                dataField: 'customFormula',
                caption:   lang["DATA_SEGMENT_CUSTOM_FORMULA"]
            },
            {
                alignment: 'center',
                dataField: 'timeLapseWarnMinutes',
                caption:   lang["DATA_SEGMENT_TIME_LAPSE_WARN_PRIOR_TO_FAILURE"]
            },
            {
                alignment: 'center',
                dataField: 'timeLapseMinDuration',
                caption:   lang["DATA_SEGMENT_TIME_LAPSE_MINIMUM_DURATION"]
            },
            {
                alignment: 'center',
                dataField: 'timeLapseMaxDuration',
                caption:   lang["DATA_SEGMENT_TIME_LAPSE_MAXIMUM_DURATION"]
            },
            {
                alignment: 'center',
                dataField: 'timeLapseDuration',
                caption:   lang["DATA_SEGMENT_TIME_LAPSE_DURATION_IN_MINUTE"]
            },
            {
                alignment: 'center',
                dataField: 'spcVariable',
                caption:   lang["DATA_SEGMENT_SPC_VARIABLE_VALUE"]
            },
            {
                alignment: 'center',
                dataField: 'startTime',
                caption:   lang["START_TIME"]
            },
            {
                alignment: 'center',
                dataField: 'endTime',
                caption:   lang["END_TIME"]
            },
            {
                alignment: 'center',
                dataField: 'elapsedTime',
                caption:   lang["ELAPSED_TIME"]
            }];
        return columns;
    }
}