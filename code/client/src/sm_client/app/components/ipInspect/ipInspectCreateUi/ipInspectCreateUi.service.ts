// LINT_TAG 4C77E8C6A1391A3D2D7E164CBEF62044D132A6308C665CFEEE08B38084B91431
'use strict';
import $log from 'hlog';
import { Injectable } from "@angular/core";
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';
import { map } from 'rxjs/operators';
@Injectable({
    providedIn: 'root',
})
export class ipInspectCreateUiService {

    constructor(private angularDataService: AngularDataService) {

    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params).pipe(
            map(response => response.body)
        );
    }
}
