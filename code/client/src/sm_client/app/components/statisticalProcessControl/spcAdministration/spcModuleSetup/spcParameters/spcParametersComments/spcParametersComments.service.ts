'use strict';
import {Injectable} from '@angular/core';
import {map} from 'rxjs/operators';
import {AngularDataService} from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {MemoRequestDTO} from "../../../../../../common/dataservice/dto/memoRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
export class SpcParametersCommentsService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(
            map(response => response.body));
    }
}
