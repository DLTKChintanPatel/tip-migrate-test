import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../../common/dataservice/angularDataService.service";
import { MemoRequestDTO } from "../../../../../common/dataservice/dto/memoRequestDTO.model";


@Injectable({
    providedIn: 'root',
})
export class SnParamsCommentsService {
    constructor (private angularDataService: AngularDataService) {
    }

    getMemoText ( request: MemoRequestDTO ) {
        return this.angularDataService.getMemoText( request ).pipe(
            map(response => response.body)
        );
    }
}
