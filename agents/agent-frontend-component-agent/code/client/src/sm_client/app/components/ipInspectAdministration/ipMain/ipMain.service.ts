import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { IPInspectDetailRequestDTO } from "src/sm_client/app/common/dataservice/dto/iPInspectDetailRequestDTO.model";
import { IpRecordDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/ipRecordDeleteRequestDTO.model";
import { IpReverseRequestDTO } from "src/sm_client/app/common/dataservice/dto/ipReverseRequestDTO.model";
import { IPWorkOrderSerialListRequestDTO } from "src/sm_client/app/common/dataservice/dto/iPWorkOrderSerialListRequestDTO.model";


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