import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { RiFaiTransactRequestDTO } from "src/sm_client/app/common/dataservice/dto/riFaiTransactRequestDTO.model";
import { RiFaiSaveUpdateDTO } from "src/sm_client/app/common/dataservice/dto/riFaiSaveUpdateDTO.model";
import { SupplierNameRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import { Observable } from "rxjs";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { ItemMasterResponseDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterResponseDTO.model";


@Injectable({
    providedIn: 'root',
  })
  
export class RiFaiService {
    constructor (private angularDataService: AngularDataService ) {}

    getRiFaiTransact ( params: RiFaiTransactRequestDTO ) {
        return this.angularDataService.getRiFaiTransact( params ).pipe(map(result => result.body));
    }

    deleteRiFAI ( params: RiFaiSaveUpdateDTO ) {
        return this.angularDataService.deleteRiFAI( params ).pipe(map(result => result.body));
    }

    getSupplierName ( params: SupplierNameRequestDTO ) {
        return this.angularDataService.getSupplierName( params ).pipe(map(result => result.body));
    }
    
    getItemMaster(params: ItemMasterRequestDTO): Observable<ItemMasterResponseDTO> {
        return this.angularDataService.getItemMaster(params).pipe(map(response => response.body));
    }
}