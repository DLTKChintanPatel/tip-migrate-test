import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { ApqVoidRequestDTO } from 'src/sm_client/app/common/dataservice/dto/apqVoidRequestDTO.model';
import { ApqTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/apqTypeRequestDTO.model';
import { Observable } from 'rxjs';
import { ApqTypeHistResponseDTO } from 'src/sm_client/app/common/dataservice/dto/apqTypeHistResponseDTO.model';
import { ResultDTO } from 'src/sm_client/app/common/dataservice/dto/resultDTO.model';

@Injectable({
    providedIn: 'root',
})
export class ApqVoidFormService {
    constructor(private angularDataService: AngularDataService) { }

    voidApq(params: ApqVoidRequestDTO): Observable<ResultDTO> {
        return this.angularDataService.voidApq(params).pipe(
            map(response => response.body)
        );
    }

    getApqTypeHist(params: ApqTypeRequestDTO): Observable<ApqTypeHistResponseDTO> {
        return this.angularDataService.getApqTypeHist(params).pipe(
            map(response => response.body)
        );
    }
}