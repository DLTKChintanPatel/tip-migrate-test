import { FaiDTO } from './../../common/dataservice/dto/faiDTO.model';
import { Injectable } from "@angular/core";
import { AngularDataService } from "../../common/dataservice/angularDataService.service";
import { map } from "rxjs/operators";

@Injectable({
    providedIn: 'root'
})
export class FaiService {
    constructor(private angularDataService: AngularDataService) {}

    deleteFirstReceipt(params: FaiDTO) {
        return this.angularDataService.deleteFirstReceipt(params).pipe(
            map(response => response.body)
        );
    }
}