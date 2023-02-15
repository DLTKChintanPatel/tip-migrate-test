// LINT_TAG 1CBA1EDC9BCBF7DA76F9062C9F73D98B390371F18E158B1641ECC67869BFD6BE
'use strict';

import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { MemoResponseDTO } from "src/sm_client/app/common/dataservice/dto/memoResponseDTO.model";

@Injectable({
    providedIn: 'root',
})
export class ChTypeCommentsService {
    constructor(public angularDataService: AngularDataService) {

    }

    getMemoText(params: MemoRequestDTO): Observable<MemoResponseDTO> {
        return this.angularDataService.getMemo(params)
            .pipe(map(response => response.body));
    }
}
