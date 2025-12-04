'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { SampleMethodUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sampleMethodUpdateRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { SampleMethodUpdateResponseDTO } from 'src/sm_client/app/common/dataservice/dto/sampleMethodUpdateResponseDTO.model';

@Injectable({
    providedIn: 'root',
})
export class SampleMethodFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateSampleMethod(params : SampleMethodUpdateRequestDTO): Observable<SampleMethodUpdateResponseDTO> {
        return this.angularDataService.saveOrUpdateSampleMethod(params).pipe(
            map(response => response.body)
        );
    }
}
