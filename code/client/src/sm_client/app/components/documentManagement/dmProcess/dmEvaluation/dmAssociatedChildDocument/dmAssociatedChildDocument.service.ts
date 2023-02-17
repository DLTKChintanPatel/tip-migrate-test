import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DmDocumentManagementRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentManagementRequestDTO.model';
import { DmDocumentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';

@Injectable({
    providedIn: 'root',
})
export class DmAssociatedChildDocumentService{

    constructor(private angularDataService: AngularDataService) {
    }
    
    saveOrUpdateDmDocument(request: DmDocumentManagementRequestDTO) {
        return this.angularDataService.saveOrUpdateDmDocument(request).pipe(map(result => result.body));
    }

    getDmDocument(request: DmDocumentRequestDTO) {
        return this.angularDataService.getDmDocument(request).pipe(map(result => result.body));
    }

    getGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'childDmsn',
                "dataType":  'number',
                "caption":   lang["CHILD_DM_NUMBER"],
                "cellTemplate": "DmNumberViewTemplate",
                "editCellTemplate": "DmNumberEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'childDocRev',
                "dataType":     'string',
                "caption":      lang["CHILD_DM_REVISION"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'childTitile',
                "dataType":     'string',
                "caption":      lang["CHILD_DM_TITLE"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'childDmStatus',
                "dataType":     'string',
                "caption":      lang["CHILD_DM_STATUS"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dmsn',
                "dataType":     'number',
                "caption":      lang["PARENT_DM_NUMBER"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'docRev',
                "dataType":     'string',
                "caption":      lang["PARENT_DM_REVISION"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dmStatus',
                "dataType":     'string',
                "caption":      lang["PARENT_DM_STATUS"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'dateModified',
                "caption":            lang["DATE_REVISED"],
                "allowEditing":       false,
                "cssClass":           'readonly',
                "calculateCellValue": (data) => {
                    return dateToFrmtDate(data.dateModified);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "dataType":     'string',
                "caption":      lang["REVISED_BY"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'fileName',
                "dataType":     'string',
                "caption":      lang["DOCUMENT"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'ownedByParent',
                "dataType":     'string',
                "caption":      lang["OWNED_BY_PARENT"],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}
