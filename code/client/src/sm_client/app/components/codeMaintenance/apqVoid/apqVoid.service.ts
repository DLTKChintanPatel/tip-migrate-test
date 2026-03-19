import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { JobTypeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/jobTypeListRequestDTO.model';
import { JobTypeUpdateResponseDTO } from 'src/sm_client/app/common/dataservice/dto/jobTypeUpdateResponseDTO.model';

@Injectable({
    providedIn: 'root'
})

export class ApqVoidService {
    constructor(private angularDataService: AngularDataService) {}

    saveUpdateTmJobCode(params: JobTypeListRequestDTO): Observable<JobTypeUpdateResponseDTO> {
        return this.angularDataService.saveUpdateTmJobCode(params).pipe(
            map(response => response.body)
        );
    }
}