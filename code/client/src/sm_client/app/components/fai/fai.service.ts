import { FaiDTO } from './src/sm_client/app/common/dataservice/dto/faiDTO.model';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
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