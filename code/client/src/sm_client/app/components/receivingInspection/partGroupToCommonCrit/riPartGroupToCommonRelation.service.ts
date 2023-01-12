// LINT_TAG 1377EF813A94A5CBD49398873761794522E261C5769DB10F2C2D8A4C61F9DD0C
'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "../../../common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})
export class RiPartGroupToCommonRelationService {

    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

}
