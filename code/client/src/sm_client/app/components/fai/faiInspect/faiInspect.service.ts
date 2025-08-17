import { FaiDTO } from './../../../common/dataservice/dto/faiDTO.model';
import { Injectable } from "@angular/core";
import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import { map } from "rxjs/operators";
import { MemoRequestDTO } from "../../../common/dataservice/dto/memoRequestDTO.model";
import { ItemMasterRequestDTO } from '../../../common/dataservice/dto/itemMasterRequestDTO.model';
import { DmWhereUsedRequestDTO } from '../../../common/dataservice/dto/dmWhereUsedRequestDTO.model';
import { BaseDTO } from '../../../common/dataservice/dto/baseDTO.model';
import { Observable } from 'rxjs';
import { IpRecordRequestDTO } from '../../../common/dataservice/dto/ipRecordRequestDTO.model';
import { GetTotalNcQtyForLinkedNCRequestDTO } from '../../../common/dataservice/dto/getTotalNcQtyForLinkedNCRequestDTO.model';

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

    getLinkedNCCount ( params: GetTotalNcQtyForLinkedNCRequestDTO ) {
        return this.angularDataService.getLinkedNCCount(params).pipe(
            map(response => response.body)
        );
    }
}