// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabService.interface';
import { DmProcessDomain } from '../../dmProcess.domain';
import { GDmVendorRel } from 'src/sm_client/app/common/dataservice/domain/gDmVendorRel.model';
import { GDmVendorRelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gDmVendorRelRequestDTO.model';
import lodash from "lodash";

@Injectable({
    providedIn: 'root',
})
export class DmAssociatedSuppliersService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService, private domain: DmProcessDomain) {
       
    }

    getRelationRecordList() {
        return lodash.get(this.domain, "dmData.suppliers", []) ;
    }

    updateSaveRelationRecord(params: GDmVendorRelRequestDTO) {
        return this.angularDataService.updateSavedmAssociateRecord(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params: GDmVendorRel) {
        return this.angularDataService.deleteAssociateSuplRecord(params)
            .pipe(map(response => response.body));
    }

}
