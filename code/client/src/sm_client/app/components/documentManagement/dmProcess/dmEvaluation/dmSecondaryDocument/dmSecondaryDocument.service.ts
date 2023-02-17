import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { DmDocumentSecondaryDocRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmDocumentSecondaryDocRequestDTO.model";

@Injectable({
    providedIn: "root"
})
export class DmSecondaryDocumentService {
    constructor(private angularDataService: AngularDataService) {
    }

    updateSecondaryDmDocument(request: DmDocumentSecondaryDocRequestDTO) {
        return this.angularDataService.updateSecondaryDmDocument(request).pipe(map(result => result.body));
    }
}