import { FaiDTO } from './../../../common/dataservice/dto/faiDTO.model';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from "rxjs/operators";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';

@Injectable({
    providedIn: 'root'
})
export class FaiInspectService {
    constructor(private angularDataService: AngularDataService){}

    getMemoText (request: MemoRequestDTO) {
        return this.angularDataService.getMemo(request).pipe(
            map(response => response.body)
        );
    }

    saveFirstReceipt(params: FaiDTO) {
        return this.angularDataService.saveFirstReceipt(params).pipe(
            map(response => response.body)
        );
    }

    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(
            map(response => response.body)
        );
    }

    getCurrentDBTime() {
        return this.angularDataService.getCurrentDBTime();
    }
}