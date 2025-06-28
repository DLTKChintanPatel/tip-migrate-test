import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";



@Injectable({
    providedIn : 'root'
})
export class IpCommonCriteriaReviewService {
    constructor(private angularDataService: AngularDataService) {};


    getMemoText(request) {
        return this.angularDataService.getMemo(request).pipe(
            map(response => response.body)
        );
    }
}