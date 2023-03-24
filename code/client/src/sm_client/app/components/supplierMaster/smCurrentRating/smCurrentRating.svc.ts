import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: "root"
})
export class SmCurrentRatingService {
    constructor ( private angularDataService: AngularDataService) {
    }

    // saveSmGeneral(params: SmCreateOrUpdateRequestDTO) {
    //     return this.angularDataService.saveSmRecord(params).pipe(map(result => result.body));
    // }
}