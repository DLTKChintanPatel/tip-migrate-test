import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import { FindFormProjectListRequestDTO } from "../../../common/dataservice/dto/findFormProjectListRequestDTO.model";

@Injectable({
    providedIn: "root"
})
export class CmIdentificationService {
    constructor ( private angularDataService: AngularDataService) {
    }

    getProjectList(params: FindFormProjectListRequestDTO) {
        return this.angularDataService.getProjectList(params);
    }

}