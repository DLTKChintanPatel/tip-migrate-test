import { Injectable } from "@angular/core";
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class WorkOrderStepRelationService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getOperationNotes(request) {
        return this.angularDataService.getOperationNotes(request).pipe(map(response => response.body ));
    }

}