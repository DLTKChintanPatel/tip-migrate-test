import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { BaseDTO } from 'src/sm_client/app/common/dataservice/dto/baseDTO.model';
import { LocationCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model';
import { LocationWorkCenterRelDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/locationWorkCenterRelDeleteRequestDTO.model';
import { LocationWorkCenterRelListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/locationWorkCenterRelListResponseDTO.model'; 
import { LocationWorkCenterRelSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/locationWorkCenterRelSaveUpdateRequestDTO.model'; 
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class LocationToWorkCenterRelationResultService {
    
    constructor (public angularDataService: AngularDataService) {}

    getRelationListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
				"id":	            'locationToWorkCenterRelationResultGrid1',
                "alignment":        'center',
                "dataField":        'workCenter',
                "caption":          lang['WORK_CENTER'],
                "cellTemplate":     "workCenterViewTemplate",
                "editCellTemplate": "workCenterEditTemplate"
            },
            {
				"id":	        'locationToWorkCenterRelationResultGrid2',
                "alignment":    'center',
                "dataField":    'wcDesc',
                "caption":      lang['DESCRIPTION'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	        'locationToWorkCenterRelationResultGrid3',
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	        'locationToWorkCenterRelationResultGrid4',
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang['DATE_REVISED'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	        'locationToWorkCenterRelationResultGrid5',
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang['ORIGINATING_BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	        'locationToWorkCenterRelationResultGrid6',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    getRelationRecordList(params: LocationCodeListRequestDTO): Observable<LocationWorkCenterRelListResponseDTO> {
        return this.angularDataService.getLocationWorkCenterRelList(params).pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params: LocationWorkCenterRelSaveUpdateRequestDTO): Observable<LocationWorkCenterRelListResponseDTO> {
        return this.angularDataService.saveUpdateLocationWorkCenterRel(params).pipe(map(response => response.body));
    }

    deleteRelationRecord(params: LocationWorkCenterRelDeleteRequestDTO): Observable<BaseDTO> {
        return this.angularDataService.deleteLocationWorkCenterRel(params).pipe(map(response => response.body));
    }
}