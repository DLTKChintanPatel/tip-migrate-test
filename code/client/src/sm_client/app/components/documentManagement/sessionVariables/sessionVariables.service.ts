import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import { DmTypeRequestDTO } from "../../../common/dataservice/dto/dmTypeRequestDTO.model";



@Injectable({
    providedIn: 'root',
  })
export class SessionVariablesService {
    constructor(private angularDataService: AngularDataService) {}

    
    getDmType(params: DmTypeRequestDTO) {
        return this.angularDataService.getDmType(params).pipe(
            map(response => response.body)
        )
    }
}