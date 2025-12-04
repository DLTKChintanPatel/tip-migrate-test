import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { TmCourseTemplateDomain } from "./tmCourseTemplate.domain";
import { TmCourseTemplateService } from "./tmCourseTemplate.service";

export class TmCourseTemplateCommonController extends BaseComponentController {
    constructor(public name: string, public navigationService: NavigationService,
        public domain: TmCourseTemplateDomain, public tipSharedService: TipSharedService,
        public tmCourseTemplateService: TmCourseTemplateService, router: Router) {
        super(name, tipSharedService.angularDataService, navigationService, domain, tipSharedService, router);
    }
}