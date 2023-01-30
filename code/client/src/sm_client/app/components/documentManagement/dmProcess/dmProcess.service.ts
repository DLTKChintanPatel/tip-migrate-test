import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { DmDocumentManagementRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmDocumentManagementRequestDTO.model";
import { DmTypeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmTypeListRequestDTO.model";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";

@Injectable({
    providedIn: "root"
})
export class DmProcessService {
    constructor(private angularDataService: AngularDataService) {
    }

    getDmPwAdmin(request: pwAdminRequestDTO) {
        return this.angularDataService.getDmPwAdmin(request).pipe(map(result => result.body));
    }

    getDmTypeDocumentList(request: DmTypeListRequestDTO) {
        return this.angularDataService.getDmTypeDocumentList(request).pipe(map(result => result.body));
    }

    saveOrUpdateDmDocument(request: DmDocumentManagementRequestDTO) {
        return this.angularDataService.saveOrUpdateDmDocument(request).pipe(map(result => result.body));
    }
}