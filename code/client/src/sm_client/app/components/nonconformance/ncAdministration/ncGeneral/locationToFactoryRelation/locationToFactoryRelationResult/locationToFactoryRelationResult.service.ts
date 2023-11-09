import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { BaseDTO } from 'src/sm_client/app/common/dataservice/dto/baseDTO.model';
import { LocationCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model';
import { LocationFactoryRelDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/locationFactoryRelDeleteRequestDTO.model';
import { LocationFactoryRelListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/locationFactoryRelListResponseDTO.model';
import { LocationFactoryRelSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/locationFactoryRelSaveUpdateRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class LocationToFactoryRelationResultService {
    
    constructor (public angularDataService: AngularDataService) {}

    getRelationListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
				"id":	            'locationToFactoryRelationResultGrid1',
                "alignment":        'center',
                "dataField":        'factoryCode',
                "caption":          lang['FACTORY_CODE'],
                "cellTemplate":     "factoryCodeViewTemplate",
                "editCellTemplate": "factoryCodeEditTemplate"
            },
            {
				"id":	        'locationToFactoryRelationResultGrid2',
                "alignment":    'center',
                "dataField":    'factoryDesc',
                "caption":      lang['DESCRIPTION'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	        'locationToFactoryRelationResultGrid3',
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	        'locationToFactoryRelationResultGrid4',
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang['DATE_REVISED'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	        'locationToFactoryRelationResultGrid5',
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang['ORIGINATING_BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	        'locationToFactoryRelationResultGrid6',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    getRelationRecordList(params: LocationCodeListRequestDTO): Observable<LocationFactoryRelListResponseDTO> {
        return this.angularDataService.getLocationFactoryRelList(params).pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params: LocationFactoryRelSaveUpdateRequestDTO): Observable<LocationFactoryRelListResponseDTO> {
        return this.angularDataService.saveUpdateLocationFactoryRel(params).pipe(map(response => response.body));
    }

    deleteRelationRecord(params: LocationFactoryRelDeleteRequestDTO): Observable<BaseDTO> {
        return this.angularDataService.deleteLocationFactoryRel(params).pipe(map(response => response.body));
    }
}