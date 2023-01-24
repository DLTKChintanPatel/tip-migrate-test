import { Injectable } from "@angular/core";
import { AngularDataService } from "../../common/dataservice/angularDataService.service";
import DataService from "../../common/dataservice/dataService";

@Injectable({
    providedIn: "root"
})
export class ChangeManagementService {
    constructor ( private dataService: DataService, private angularDataService: AngularDataService ) {
        
    }
}