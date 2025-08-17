import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "../../../../../../common/dataservice/angularDataService.service";
import { GageRRDetailsRequestDTO } from '../../../../../../common/dataservice/dto/gageRRDetailsRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class GageRRAppraiserService {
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