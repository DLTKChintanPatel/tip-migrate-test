import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";



@Injectable({
    providedIn : 'root'
})
export class IpCommonCriteriaQueryService {
    constructor(private angularDataService: AngularDataService) {};


    queryIpCommonCriteria(params) {
        return this.angularDataService.queryIpCommonCriteria(params).pipe(
            map(response => response.body)
        );
    }
}