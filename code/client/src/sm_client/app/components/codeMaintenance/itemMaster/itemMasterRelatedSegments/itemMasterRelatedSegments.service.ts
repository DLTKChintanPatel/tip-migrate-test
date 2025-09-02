'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {ItemMasterRequestDTO} from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import {
    GetRelatedSegmentListRequestDTO
} from "src/sm_client/app/common/dataservice/dto/getRelatedSegmentListRequestDTO.model";
import {
    SaveUpdateRelatedSegmentRequestDTO
} from "src/sm_client/app/common/dataservice/dto/saveUpdateRelatedSegmentRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { BasicDropdownElement } from "src/sm_client/app/types/tipBasicTypes";

@Injectable({
    providedIn: 'root',
})

export class ItemMasterRelatedSegmentsService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getAlternatePartListForItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getAlternatePartListForItemMaster(params).pipe(
            map(response => response.body)
        );
    }

    saveUpdateRelatedSegment(params: SaveUpdateRelatedSegmentRequestDTO) {
        return this.angularDataService.saveUpdateRelatedSegment(params).pipe(
            map(response => response.body)
        );
    }

    getRelatedSegmentList(params: GetRelatedSegmentListRequestDTO) {
        return this.angularDataService.getRelatedSegmentList(params).pipe(
            map(response => response.body)
        );
    }

    lookUpElementType(lang: Map<string, string>, elementType: string): string {
        let elementTypes: BasicDropdownElement[] = [
            {"id": 'checkbox', "name": lang['CHECK_BOX']},
            {"id": 'date', "name": lang['DATE']},
            {"id": 'datetimewithstamp', "name": lang['DATE_AND_TIME']},
            {"id": 'input', "name": lang['TEXT_FIELD']},
            {"id": 'number', "name": lang['NUMERIC_FIELD']},
            {"id": 'textarea', "name": lang['TEXT_BOX']},
            {"id": 'attachmentbarWithTextarea', "name": lang['TEXT_BOX_WITH_ATTACHMENT']},
            {"id": 'dropdown', "name": lang['DROPDOWN_SELECT']},
            {"id": 'timeControlled', "name": lang['TIME_CONTROLLED']},
            {"id": 'sectionHeader', "name": lang['SECTION_HEADER']},
            {"id": 'radiogroup', "name": lang['RADIO_SELECT']},
            {"id": 'timeLapseEvent', "name": lang['TIME_LAPSE_EVENT']},
            {"id": 'spcDataEntry', "name": lang['SPC_DATA_ENTRY']},
            {"id": 'customDataCalculation', "name": lang['CUSTOM_DATA_CALCULATION']},
            {"id": 'recordAsset', "name": lang['RECORD_ASSET_NUMBER_FAMILY']},
            {"id": 'receiverInterface', "name": lang['RECEIVER_INTERFACE']}
        ];
        let item = elementTypes.find(item => item.id == elementType);
        return item ? item.name : null;
    }

    lookUpFormData(lang: Map<string, string>, formData: string): string {
        let elementTypes: BasicDropdownElement[] = [
            {"id": 'O', "name": lang['DATA_ONLY']},
            {"id": 'H', "name": lang['MAINTAIN_MAXIMUM']},
            {"id": 'L', "name": lang['MAINTAIN_MINIMUM']}
        ];
        let item = elementTypes.find(item => item.id == formData);
        return item ? item.name : null;
    }

    getRelatedSegmentsListGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'label',
                "dataType": 'string',
                "allowEditing": false,
                "caption": lang['SEGMENT_NAME']
            },
            {
                "alignment": 'center',
                "dataField": 'elementType',
                "dataType": 'string',
                "allowEditing": false,
                "caption": lang['SEGMENT_TYPE'],
                "customizeText": (e) => this.lookUpElementType(lang, e.value);
            },
            {
                "alignment": 'center',
                "dataField": 'segmentStyleHours',
                "dataType": 'boolean',
                "allowEditing": false,
                "calculateCellValue": (data) => {
                    return (data.segmentStyleHours == 'T' || data.segmentStyleHours == true);
                },
                "caption": lang['INCREMENT_HOURS']
            },
            {
                "alignment": 'center',
                "dataField": 'segmentStyleUse',
                "dataType": 'boolean',
                "allowEditing": false,
                "calculateCellValue": (data) => {
                    return (data.segmentStyleUse == 'T' || data.segmentStyleUse == true);
                },
                "caption": lang['INCREMENT_USE']
            },
            {
                "alignment": 'center',
                "dataField": 'segmentStyleFormData',
                "dataType": 'string',
                "allowEditing": false,
                "caption": lang['FORM_DATA'],
                "customizeText": (e) => this.lookUpFormData(lang, e.value);
            },
            {
                "alignment": 'center',
                "dataField": 'intervalHours',
                "dataType": 'number',
                "caption": lang['INTERVAL_HOURS'],
                "cellTemplate": "intervalHoursViewTemplate",
                "editCellTemplate": "intervalHoursEditTemplate",
            },
            {
                "alignment": 'center',
                "dataField": 'intervalHoursWarn',
                "dataType": 'number',
                "caption": lang['INTERVAL_HOURS_WARN'],
                "cellTemplate": "intervalHoursWarnViewTemplate",
                "editCellTemplate": "intervalHoursWarnEditTemplate",
            },
            {
                "alignment": 'center',
                "dataField": 'lifeLimitHours',
                "dataType": 'number',
                "caption": lang['LIFE_LIMIT_HOURS'],
                "cellTemplate": "lifeLimitHoursViewTemplate",
                "editCellTemplate": "lifeLimitHoursEditTemplate",
            },
            {
                "alignment": 'center',
                "dataField": 'lifeHoursWarn',
                "dataType": 'number',
                "caption": lang['LIFE_HOURS_WARN'],
                "cellTemplate": "lifeHoursWarnViewTemplate",
                "editCellTemplate": "lifeHoursWarnEditTemplate",
            },
            {
                "alignment": 'center',
                "dataField": 'intervalUse',
                "dataType": 'number',
                "caption": lang['INTERVAL_USE'],
                "cellTemplate": "intervalUseViewTemplate",
                "editCellTemplate": "intervalUseEditTemplate",
            },
            {
                "alignment": 'center',
                "dataField": 'intervalUseWarn',
                "dataType": 'number',
                "caption": lang['INTERVAL_USE_WARN'],
                "cellTemplate": "intervalUseWarnViewTemplate",
                "editCellTemplate": "intervalUseWarnEditTemplate",
            },
            {
                "alignment": 'center',
                "dataField": 'lifeLimitUse',
                "dataType": 'number',
                "caption": lang['LIFE_LIMIT_USE'],
                "cellTemplate": "lifeLimitUseViewTemplate",
                "editCellTemplate": "lifeLimitUseEditTemplate",
            },
            {
                "alignment": 'center',
                "dataField": 'lifeUseWarn',
                "dataType": 'number',
                "caption": lang['LIFE_USE_WARN'],
                "cellTemplate": "lifeUseWarnViewTemplate",
                "editCellTemplate": "lifeUseWarnEditTemplate",
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "dataType": 'string',
                "allowEditing": false,
                "caption": lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType": 'datetime',
                "allowEditing": false,
                "caption": lang['DATE_REVISED'],
                "format": "MM/dd/yyyy hh:mm aa"
            },
            {
                "alignment": 'center',
                "dataField": 'origBusinessUnit',
                "dataType": 'string',
                "allowEditing": false,
                "caption": lang['BUSINESS_UNIT']
            },
            {
                "alignment": 'center',
                "dataField": 'itemMasterRevision',
                "caption":   lang['ITEM_MASTER_REVISION'],
                "allowEditing": false
            }
        ];
        return columns;
    }
}