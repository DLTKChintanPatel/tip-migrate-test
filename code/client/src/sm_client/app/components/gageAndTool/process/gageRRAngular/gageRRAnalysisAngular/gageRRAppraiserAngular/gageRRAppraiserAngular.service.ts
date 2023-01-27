import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GageRRDetailsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gageRRDetailsRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class GageRRAppraiserAngularService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getGageRrDetailsResults(request: GageRRDetailsRequestDTO) {
        return this.angularDataService.getGageRrDetailsResults(request).pipe(
            map(response => response.body)
        );
    }
      
}