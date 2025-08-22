import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from "rxjs/operators";
import { GtTestStationAuditRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtTestStationAuditRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GtTstStationRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtTstStationRequestDTO.model";
import { GtTstStationRequestListDTO } from "src/sm_client/app/common/dataservice/dto/gtTstStationRequestListDTO.model";
import { FindFormAssetNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormAssetNumberRequestDTO.model";

@Injectable({
    providedIn: 'root'
})
export class GtMasterTestStationService {
    constructor(private angularDataService: AngularDataService) {}

    getTestStationAuditTrail(params: GtTestStationAuditRequestDTO) {
        return this.angularDataService.getTestStationAuditTrail(params).pipe(
            map(res => res.body)
        );
    }

    getgtMasterTestStation(params: GtTstStationRequestDTO) {
        return this.angularDataService.getgtMasterTestStation(params).pipe(
            map(res => res.body)
        );
    }

    saveAndUpdateGtTstStation(params: GtTstStationRequestListDTO) {
        return this.angularDataService.saveAndUpdateGtTstStation(params).pipe(
            map(res => res.body)
        );
    }

    findAssetNumberList(params: FindFormAssetNumberRequestDTO) {
        return this.angularDataService.findAssetNumberList(params);
    }

    getListGridColumns(self): TipGridColumn[] {
        let lang: Map<string, string> = self.vari[0];
        let columns: TipGridColumn[] = [
            {
                alignment: 'center',
                dataField: 'subToolNum',
                caption:   lang['SUB_TOOL_NUMBER'],
                cellTemplate:     'subToolNumViewTemplate',
                editCellTemplate: 'subToolNumEditTemplate',
                validationRules : [
                    {
                        type:    'required',
                        message: lang['ENTER_VALID_SUB_TOOL_NUMBER']
                    }
                ]
            },
            {
                alignment:    'center',
                dataField:    'toolNumDesc',
                cssClass:     'readonly',
                allowEditing: false,
                caption:      lang['DESCRIPTION']
            },
            {
                alignment:    'center',
                dataField:    'gtStatusCode',
                cssClass:     'readonly',
                allowEditing: false,
                caption:      lang['TOOL_STATUS']
            },
            {
                alignment:    'center',
                dataField:    'manufacturerSn',
                cssClass:     'readonly',
                allowEditing: false,
                caption:      lang['MANUFACTURER_SERIAL_NUMBER']
            },
            {
                alignment:    'center',
                dataField:    'partNumber',
                cssClass:     'readonly',
                allowEditing: false,
                caption:      lang['PART_NUMBER']
            },
            {
                alignment:    'center',
                dataField:    'calDueDate',
                cssClass:     'readonly',
                allowEditing: false,
                dataType:     'date',
                caption:      lang['DATE_NEXT_CALIBRATION_DUE']
            },
            {
                alignment:    'center',
                dataField:    'whoModified',
                cssClass:     'readonly',
                allowEditing: false,
                caption:      lang['REVISED_BY']
            },
            {
                alignment:    'center',
                dataField:    'gtype',
                cssClass:     'readonly',
                allowEditing: false,
                caption:      lang['TOOL_TYPE']
            },
            {
                alignment:    'center',
                dataField:    'stockRoom',
                cssClass:     'readonly',
                allowEditing: false,
                caption:      lang['STOCK_ROOM']
            },
            {
                alignment: 'center',
                dataField: 'location',
                caption:   lang['STOCK_ROOM_LOCATION'],
                lookup:    {
                    dataSource: (options) => {
                        let dataSourceConfiguration = {
                            store: self.domain.gtMaster.gtLocations
                        };
                        return dataSourceConfiguration;
                    },
                    valueExpr:   'location',
                    displayExpr: 'location'
                }
            },
            {
                alignment:    'center',
                dataField:    'custodian',
                cssClass:     'readonly',
                allowEditing: false,
                caption:      lang['CUSTODIAN']
            },
            {
                alignment:    'center',
                dataField:    'owningOrganization',
                cssClass:     'readonly',
                allowEditing: false,
                caption:      lang['CUSTOMER']
            },
            {
                alignment:    'center',
                dataField:    'owningDepartment',
                cssClass:     'readonly',
                allowEditing: false,
                caption:      lang['OWNING_DEPARTMENT']
            },
            {
                alignment:    'center',
                dataField:    'owningContract',
                cssClass:     'readonly',
                allowEditing: false,
                caption:      lang['OWINING_CONTRACT']
            },
            {
                alignment:    'center',
                dataField:    'locationCmnts',
                cssClass:     'readonly',
                allowEditing: false,
                caption:      lang['LOCATION_COMMENTS']
            },
            {
                alignment:    'center',
                dataField:    'modelNum',
                cssClass:     'readonly',
                allowEditing: false,
                caption:      lang['MODEL_NO']
            },
            {
                alignment:    'center',
                dataField:    'rangeNum',
                cssClass:     'readonly',
                allowEditing: false,
                caption:      lang['RANGE']
            }

        ];
        return columns;
    }

    getAuditTrailGridColumns(lang): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                alignment: 'center',
                dataField: 'subToolNum',
                caption:   lang['SECURITY_GROUP']
            },
            {
                alignment: 'center',
                dataField: 'subToolNumDesc',
                caption:   lang['DESCRIPTION']
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption:   lang['REVISED_BY']
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption:   lang['DATE_REVISED'],
                dataType:  'date'
            },
            {
                alignment: 'center',
                dataField: 'reasonModified',
                caption:   lang['RESASON_MODIFIED'],
                dataType:  'date'
            },
        ];
        return columns;
    }
}