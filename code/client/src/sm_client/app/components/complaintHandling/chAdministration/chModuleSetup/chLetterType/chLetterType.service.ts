import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "../../../../../common/dataservice/angularDataService.service";
import { SaveOrUpdateChLetterTypeRequestDTO } from '../../../../../common/dataservice/dto/saveOrUpdateChLetterTypeRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class ChLetterTypeService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateRecord(params: SaveOrUpdateChLetterTypeRequestDTO) {
        return this.angularDataService.updateSaveChLetterType(params).pipe(
            map(response => response.body)
        );
    }
}