import { Injectable } from '@angular/core';
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { MemoRequestDTO } from "../../../../common/dataservice/dto/memoRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class AmTypeCommentsService {
    constructor (private angularDataService: AngularDataService) {}

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemoText(params).pipe(
            map(response => response.body)
        );
    }
}