import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { map } from "rxjs/operators";
import { GtLocationRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtLocationRequestDTO.model";
import { GtAssetToStockRoomDTO } from "src/sm_client/app/common/dataservice/dto/gtAssetToStockRoomDTO.model";
import { GtAssetToStockRoomSaveUpdateDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtAssetToStockRoomSaveUpdateDeleteRequestDTO.model";

@Injectable({
    providedIn: 'root'
})
export class GtMasterStockRoomLocationService {
    constructor(private angularDataService: AngularDataService) {}

    getAssetToStockRoomLocationRelList(params: GtAssetToStockRoomDTO) {
        return this.angularDataService.getAssetToStockRoomLocationRelList(params).pipe(
            map(res => res.body)
        );
    }

    saveUpdateDeleteGtRoomLocationRel(params: GtAssetToStockRoomSaveUpdateDeleteRequestDTO) {
        return this.angularDataService.saveUpdateDeleteGtRoomLocationRel(params).pipe(
            map(res => res.body)
        );
    }

    listStockRoomLocation(params: GtLocationRequestDTO) {
        return this.angularDataService.listStockRoomLocation(params);
    }

    getStockRoomLocationListGridColumns(lang): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'location',
                "caption":      lang.STOCK_ROOM_LOCATION,
                "cellTemplate": 'locationViewTemplate',
                "editCellTemplate": 'locationEditTemplate',
                "validationRules": [
                    {
                        "type": "required",
                        "message": lang.ENTER_VALID_LOGIN_ID
                    },
                ]
            },
            {
                "alignment":    'center',
                "dataField":    'locationDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'primaryGtLocationContact',
                "caption":      lang.PRIMARY_CONTACT,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'secondaryGtLocationContact',
                "caption":      lang.SECONDARY_CONTACT,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'alternateGtLocationContact',
                "caption":      lang.ALTERNATE_CONTACT,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'revisedBy',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'dateRevised',
                "caption":      lang.DATE_REVISED,
                "dataType":     'datetime',
                "allowEditing": false,
            },
        ];
        return columns;
    }
}