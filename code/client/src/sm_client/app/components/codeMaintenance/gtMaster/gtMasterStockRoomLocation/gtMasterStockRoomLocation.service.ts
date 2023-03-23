import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "../../../tipBasicComponents/grid/grid.types";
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
                // "cellTemplate": function (container, options) {
                //     if (options.data.location) {
                //         container.append(`${options.data.location} `);
                //     } else {
                //         container.append(`${""} `);
                //     }
                //     if (!self.domain.isGtMasterRecReadOnly && self.gridCanEdit) {
                //         container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openStockRoomLocationFindForm(${options.rowIndex}, false)"></i>`)(self.scope));
                //     }
                // },
                // "editCellTemplate": function(cellElement, options) {
                //     $('<div>')
                //         .appendTo(cellElement)
                //         .dxTextBox({
                //             "value":     options.data.location,
                //             "inputAttr": {
                //                 'style': "text-transform: uppercase"
                //             },
                //             "onValueChanged": (e) => {
                //                 options.setValue(e.value);
                //                 self.dataModified();
                //                 if (e.value) {
                //                     self.validateStockRoomLocation(e.value.toUpperCase(), options.rowIndex, cellElement);
                //                 }
                //             }
                //         });
                //     if (!self.domain.isGtMasterRecReadOnly && self.gridCanEdit) {
                //         let template = "";
                //         template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                //             style="pointer-events: auto;cursor: pointer;margin-top: 5px; width:10px;" ng-click = "vm.openStockRoomLocationFindForm(${options.rowIndex}, false)">`;
                //         template += `</i>`;
                //         cellElement.append(self.$compile(template)(self.scope));
                //     }
                // }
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