import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { LocationCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model';
import { LocationCodeListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/locationCodeListResponseDTO.model';

@Injectable({
    providedIn: 'root',
})
export class LocationToWorkCenterRelationQueryService {
    
    constructor (public angularDataService: AngularDataService) {}

    listLocationCodes(params: LocationCodeListRequestDTO): Observable<LocationCodeListResponseDTO> {
        return this.angularDataService.listLocationCodes(params).pipe(map(response => response.body));
    }
}