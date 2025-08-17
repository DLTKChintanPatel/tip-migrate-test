import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { LocationCodeListRequestDTO } from '../../../../../../common/dataservice/dto/locationCodeListRequestDTO.model';
import { LocationCodeListResponseDTO } from '../../../../../../common/dataservice/dto/locationCodeListResponseDTO.model';

@Injectable({
    providedIn: 'root',
})
export class LocationToWorkCenterRelationQueryService {
    
    constructor (public angularDataService: AngularDataService) {}

    listLocationCodes(params: LocationCodeListRequestDTO): Observable<LocationCodeListResponseDTO> {
        return this.angularDataService.listLocationCodes(params).pipe(map(response => response.body));
    }
}