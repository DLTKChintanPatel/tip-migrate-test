import { UIRouter } from "@uirouter/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { TmCourseTemplateDomain } from "./tmCourseTemplate.domain";
import { TmCourseTemplateService } from "./tmCourseTemplate.service";

export class TmCourseTemplateCommonController extends BaseComponentController {
    constructor(public name: string, public uiRouter: UIRouter,
        public domain: TmCourseTemplateDomain, public tipSharedService: TipSharedService,
        public tmCourseTemplateService: TmCourseTemplateService) {
        super(name, tipSharedService.angularDataService, uiRouter, domain, tipSharedService);
    }
}