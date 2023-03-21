import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiFaiRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riFaiRequestDTO.model';
import { BusinessUnitOnlyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';

@Injectable({
    providedIn: 'root'
})
export class RiFaiQueryService {
    constructor (private angularDataService: AngularDataService ) {}

    queryRiFai ( params: RiFaiRequestDTO ) {
        return this.angularDataService.queryRiFai( params ).pipe(map(result => result.body));
    }

    getRiSetup ( params: BusinessUnitOnlyRequestDTO ) {
        return this.angularDataService.getRiSetup( params ).pipe(map(result => result.body));
    }

    getSiPwAdmin ( params: pwAdminRequestDTO ) {
        return this.angularDataService.getSiPwAdmin( params ).pipe(map(result => result.body));
    }

    getSupplierName ( params: SupplierNameRequestDTO ) {
        return this.angularDataService.getSupplierName( params ).pipe(map(result => result.body));
    }
}

