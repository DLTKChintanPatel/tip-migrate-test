import { Injectable } from "@angular/core";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { RiCommonCritQueryRequestDTO } from "../../../../common/dataservice/dto/riCommonCritQueryRequestDTO.model";


@Injectable({
    providedIn: 'root'
})
export class RiCommonCriteriaQueryService {
    constructor (private angularDataService: AngularDataService ) {}

    

}

