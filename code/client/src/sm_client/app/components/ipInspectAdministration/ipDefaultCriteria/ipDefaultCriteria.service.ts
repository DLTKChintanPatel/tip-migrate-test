import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import { GetAQLListRequestDTO } from "../../../common/dataservice/dto/getAQLListRequestDTO.model";
import { GetDefaultCritRequestDTO } from "../../../common/dataservice/dto/getDefaultCritRequestDTO.model";
import { IpUpdateDefaultCritRequestDTO } from "../../../common/dataservice/dto/ipUpdateDefaultCritRequestDTO.model";
import { MemoRequestDTO } from "../../../common/dataservice/dto/memoRequestDTO.model";




@Injectable({
    providedIn: 'root'
})
export class IpDefaultCriteriaService {

    constructor(private angularDataService: AngularDataService){};

    getIpDefaultCriteria(params: GetDefaultCritRequestDTO) {
        return this.angularDataService.getIpDefaultCriteria(params).pipe(
            map(response => response.body)
        );
    }

    getIpCommCritDescriptionListsData() {
        return this.angularDataService.getIpCommCritDescriptionListsData().pipe(
            map(response => response.body)
        );
    }

    getAqlSampleList(params: GetAQLListRequestDTO) {
        return this.angularDataService.getAqlSampleList(params).pipe(
            map(response => response.body)
        );
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(
            map(response => response.body)
        );
    }

    getIpSetup() {
        return this.angularDataService.getIpSetup().pipe(
            map(response => response.body)
        );
    }

    updateIpDefaultCriteriaRecord(params: IpUpdateDefaultCritRequestDTO) {
        return this.angularDataService.updateIpDefaultCriteriaRecord( params).pipe(
            map(response => response.body)
        );
    }


}