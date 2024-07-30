import { FaiDTO } from './../../../common/dataservice/dto/faiDTO.model';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from "rxjs/operators";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { DmWhereUsedRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmWhereUsedRequestDTO.model';
import { BaseDTO } from 'src/sm_client/app/common/dataservice/dto/baseDTO.model';
import { Observable } from 'rxjs';
import { IpRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipRecordRequestDTO.model';
import { GetTotalNcQtyForLinkedNCRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getTotalNcQtyForLinkedNCRequestDTO.model';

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

    updateDmWhereUsedList(params: DmWhereUsedRequestDTO): Observable<BaseDTO> {
        return this.angularDataService.updateDmWhereUsedList(params).pipe(map(response => response.body));
    }

    getIpRecord(params: IpRecordRequestDTO) {
        return this.angularDataService.getIpRecord(params).pipe(
            map(response => response.body)
        );
    }

    getTotalNcQtyForLinkedNC ( params: GetTotalNcQtyForLinkedNCRequestDTO ) {
        // return this.angularDataService.getTotalNcQtyForLinkedNC( params ).then( data => data.data );
         return this.angularDataService.getTotalNcQtyForLinkedNC(params).pipe(
             map(response => response.body)
         );
     }
}