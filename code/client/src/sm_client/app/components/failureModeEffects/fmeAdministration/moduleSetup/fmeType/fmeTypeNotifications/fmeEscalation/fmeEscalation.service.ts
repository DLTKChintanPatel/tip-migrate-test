import { Injectable } from '@angular/core';
import { AngularDataService } from "../../../../../../../common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})

export class FmeEscalationService {
    constructor (private angularDataService: AngularDataService) {}
}