import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import { IPInspectDetailRequestDTO } from "../../../common/dataservice/dto/iPInspectDetailRequestDTO.model";
import { IpRecordDeleteRequestDTO } from "../../../common/dataservice/dto/ipRecordDeleteRequestDTO.model";
import { IpReverseRequestDTO } from "../../../common/dataservice/dto/ipReverseRequestDTO.model";
import { IPWorkOrderSerialListRequestDTO } from "../../../common/dataservice/dto/iPWorkOrderSerialListRequestDTO.model";


@Injectable({
    providedIn: 'root'
})
export class IpMainService {
    
    constructor(private angularDataService: AngularDataService) {};

    deleteIpRecord(params: IpRecordDeleteRequestDTO) {
        return this.angularDataService.deleteIpRecord(params).pipe(
            map(response => response.body)
        )
    }

    getIPTypeList() {
        return this.angularDataService.getIPTypeList().pipe(
            map(response => response.body)
        )
    }

    getIpInspectionDetails(params: IPInspectDetailRequestDTO) {
        return this.angularDataService.getIpInspectionDetails(params).pipe(
            map(response => response.body)
        )
    }

    getWorkOrderSerialList(params: IPWorkOrderSerialListRequestDTO) {
        return this.angularDataService.getWorkOrderSerialList(params).pipe(
            map(response => response.body)
        )
    }

    reverseInspectionRecord(params: IpReverseRequestDTO) {
        return this.angularDataService.reverseInspectionRecord(params).pipe(
            map(response => response.body)
        )
    }

}