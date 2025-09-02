import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TmCourseTemplateSaveUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/tmCourseTemplateSaveUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root'
})

export class TmCourseTemplateService {
    constructor(private angularDataService: AngularDataService) {}

    saveUpdateTmCourseTemplate(params: TmCourseTemplateSaveUpdateRequestDTO) {
        return this.angularDataService.saveUpdateTmCourseTemplate(params).pipe(
            map(response => response.body)
        );
    }
}