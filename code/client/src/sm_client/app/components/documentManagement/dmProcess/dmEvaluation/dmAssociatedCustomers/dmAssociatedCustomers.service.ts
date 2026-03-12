import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabService.interface';
import { DmProcessDomain } from '../../dmProcess.domain';
import { GDmCustomerRelRequestDTO } from 'src/sm_client/app/common/dataservice/domain/gDmCustomerRelRequestDTO.model';
import { GDmCustomerRel } from 'src/sm_client/app/common/dataservice/domain/gDmCustomerRel.model';
import { DmCustomersDTO } from 'src/sm_client/app/common/dataservice/dto/dmCustomersDTO.model';

@Injectable({
    providedIn: 'root',
})
export class DmAssociatedCustomerService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService, private domain: DmProcessDomain) {}

    getRelationRecordList(): DmCustomersDTO[] {
        return this.domain.dmData().customers || [];
    }

    updateSaveRelationRecord(params: GDmCustomerRelRequestDTO) {
        return this.angularDataService.updateSaveAssoCustRecord(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params: GDmCustomerRel) {
        return this.angularDataService.deleteAssoCustRecord(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        // Populate with appropriate column configurations
        let columns: Array<TipGridColumn> = [
            {
				"id":	'dmAssociatedCustomersGrid1',
                "alignment": 'center',
                "dataField": 'customerNumber',
                "dataType":  'string',
                "caption":   lang["CUSTOMER"],
                "cellTemplate": "customerViewTemplate",
                "editCellTemplate": "customerEditTemplate"
            },
            {
				"id":	'dmAssociatedCustomersGrid2',
                "alignment":    'center',
                "dataField":    'customerName',
                "dataType":     'string',
                "caption":      lang["CUSTOMER_NAME"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedCustomersGrid3',
                "alignment": 'center',
                "dataField": 'siteId',
                "dataType":  'string',
                "caption":   lang["SITE_ID"],
            },
            {
				"id":	'dmAssociatedCustomersGrid4',
                "alignment":    'center',
                "dataField":    'institution',
                "dataType":     'string',
                "caption":      lang["INSTITUTION"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedCustomersGrid5',
                "alignment":    'center',
                "dataField":    'state',
                "dataType":     'string',
                "caption":      lang["STATE"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedCustomersGrid6',
                "alignment":    'center',
                "dataField":    'address1',
                "dataType":     'string',
                "caption":      lang["ADDRESS_LINE_1"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedCustomersGrid7',
                "alignment":    'center',
                "dataField":    'address2',
                "dataType":     'string',
                "caption":      lang["ADDRESS_LINE_2"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedCustomersGrid8',
                "alignment":    'center',
                "dataField":    'address3',
                "dataType":     'string',
                "caption":      lang["ADDRESS_LINE_3"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedCustomersGrid9',
                "alignment":    'center',
                "dataField":    'address4',
                "dataType":     'string',
                "caption":      lang["ADDRESS_LINE_4"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedCustomersGrid10',
                "alignment":    'center',
                "dataField":    'dateModified',
                "dataType":     'date',
                "caption":      lang["DATE_REVISED"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'dmAssociatedCustomersGrid11',
                "alignment":    'center',
                "dataField":    'whoModified',
                "dataType":     'string',
                "caption":      lang["REVISED_BY"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedCustomersGrid12',
                "alignment":          'center',
                "dataField":          'notification',
                "caption":            lang["NOTIFICATION"],
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.notification == 'T' || data.notification == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": (rowData, value) => {
                    var newValue = (value == true ? 'T' : 'F');
                    rowData.notification = newValue;
                }
            }
        ];
        return columns;
    }
}
