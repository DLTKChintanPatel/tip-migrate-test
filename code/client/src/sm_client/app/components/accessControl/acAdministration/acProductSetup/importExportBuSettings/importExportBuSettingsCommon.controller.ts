import { Router } from '@angular/router';
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ImportExportBuSettingsDomain } from "./importExportBuSettings.domain";
import { ImportExportBuSettingsService } from "./importExportBuSettings.service";

export class ImportExportbuSettingsCommonController extends BaseComponentController {
    
    constructor(name: string, public importExportBuSettingsService: ImportExportBuSettingsService,
        public domain: ImportExportBuSettingsDomain, public tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
    }

    onInit(): void {
        super.onInit();
    }
}