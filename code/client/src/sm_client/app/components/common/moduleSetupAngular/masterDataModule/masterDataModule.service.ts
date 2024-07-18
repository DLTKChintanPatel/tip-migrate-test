import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from 'rxjs/operators';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { MdPwadminResponseDTO } from "src/sm_client/app/common/dataservice/dto/mdPwadminResponseDTO.model";
import { ModuleSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
export class MasterDataModuleService{
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getModuleSetupDataForMD(params: ModuleSetupRequestDTO): Observable<MdPwadminResponseDTO> {
        return this.angularDataService.getModuleSetupDataForMD(params)
            .pipe(map(response => response.body));
    }

    saveOrUpdatemasterDataModule(params: MdPwadminResponseDTO): Observable<MdPwadminResponseDTO> {
        return this.angularDataService.saveOrUpdatemasterDataModule(params)
            .pipe(map(response => response.body));
    }
}