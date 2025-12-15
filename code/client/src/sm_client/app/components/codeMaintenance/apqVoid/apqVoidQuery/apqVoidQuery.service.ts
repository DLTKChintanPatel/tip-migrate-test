import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ApqVoidDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/apqVoidDataRequestDTO.model';
import { ApqVoidDataResponseDTO } from 'src/sm_client/app/common/dataservice/dto/apqVoidDataResponseDTO.model';

@Injectable({
    providedIn: 'root',
})

export class ApqVoidQueryService {
    constructor(private angularDataService: AngularDataService) { }

    runQuery(params: ApqVoidDataRequestDTO): Observable<ApqVoidDataResponseDTO> {
        return this.angularDataService.getApqVoidList(params).pipe(
            map(response => response.body)
        );
    }
}