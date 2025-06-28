import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root'
})
export class WorkInstructionSpecificInstructionsDataService {
    constructor(private angularDataService: AngularDataService) {};

    getAllCustomElements ( params ) {
        return this.angularDataService.getAllCustomElements(params).pipe(
            map(response => response.body)
        );
    }
}