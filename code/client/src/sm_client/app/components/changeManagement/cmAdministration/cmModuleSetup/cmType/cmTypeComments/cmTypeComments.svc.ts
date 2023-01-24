// LINT_TAG 6DC5234E85F14C2320ED7F26C91DD533364C21E792B0576701EA84DDEE6A41BE
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class CmTypeCommentsService {
    constructor (private angularDataService: AngularDataService) { }
    
    getCmTypeHistList(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(map(response => response.body));
    }
}