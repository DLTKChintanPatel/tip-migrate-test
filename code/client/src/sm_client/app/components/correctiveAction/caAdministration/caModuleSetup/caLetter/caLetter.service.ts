'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../../common/dataservice/angularDataService.service";
import { CaLetterRequestDTO } from "../../../../../common/dataservice/dto/caLetterRequestDTO.model";
import { CaLetterUpdateSaveRequestDTO } from "../../../../../common/dataservice/dto/caLetterUpdateSaveRequestDTO.model";
import { MemoRequestDTO } from "../../../../../common/dataservice/dto/memoRequestDTO.model";

@Injectable({
    providedIn: "root",
})

export class CaLetterService {
    constructor(private angularDataService: AngularDataService) {}

    getCaLetterList(params: CaLetterRequestDTO) {
        return this.angularDataService.getCaLetterList(params).pipe(map(response => response.body));
    }

    updateSaveCaLetterRecord(params: CaLetterUpdateSaveRequestDTO) {
        return this.angularDataService.updateSaveCaLetterRecord(params).pipe(map(response => response.body));
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(map(response => response.body));
    }
}