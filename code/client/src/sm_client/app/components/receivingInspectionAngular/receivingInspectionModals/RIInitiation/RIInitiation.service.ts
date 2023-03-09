// LINT_TAG ADA400358CBA1C757BE73A23D142A567980D1A3D2A622C8B6FB1E71DC1565412
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { RiMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/riMasterRequestDTO.model";
import { SaveRiSubTierAssociationRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveRiSubTierAssociationRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
export class RIInitiationService {
   
    constructor(public angularDataService: AngularDataService) {}

    getRiMaster(params: RiMasterRequestDTO) {
        return this.angularDataService.getRiMaster(params).pipe(map(response => response.body));
    }

    saveRiSubTierAssociation(params: SaveRiSubTierAssociationRequestDTO) {
       return this.angularDataService.saveRiSubTierAssociation(params).pipe(map(response => response.body));
    }
}
