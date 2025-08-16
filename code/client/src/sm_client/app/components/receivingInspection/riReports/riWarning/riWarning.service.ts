import { Injectable } from "@angular/core";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})

export class RiWarningService {
    angularDataService: AngularDataService
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
}
