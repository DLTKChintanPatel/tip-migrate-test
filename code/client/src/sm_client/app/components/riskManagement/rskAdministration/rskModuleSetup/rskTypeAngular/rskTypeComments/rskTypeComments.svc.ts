'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { MemoResponseDTO } from 'src/sm_client/app/common/dataservice/dto/memoResponseDTO.model';

@Injectable({
    providedIn: 'root',
})
export class RskTypeCommentsService {
    constructor(public angularDataService: AngularDataService) {}

    getMemoText(params: MemoRequestDTO): Observable<MemoResponseDTO> {
        return this.angularDataService.getMemo(params).pipe(map(response => response.body));
    }
}