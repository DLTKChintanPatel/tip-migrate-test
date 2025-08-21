import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ImportExportBuSettingsDomain } from "./importExportBuSettings.domain";
import { ImportExportBuSettingsService } from "./importExportbuSettings.service";

export class ImportExportbuSettingsCommonController extends BaseComponentController {
    
    constructor(name: string, public importExportBuSettingsService: ImportExportBuSettingsService,
        public domain: ImportExportBuSettingsDomain, public tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService);
    }

    onInit(): void {
        super.onInit();
    }
}