import BaseComponentController from "../../../../baseComponent.controller";
import { TipSharedService } from "../../../../../sharedTools/tipSharedService.service";
import { ImportExportBuSettingsDomain } from "./importExportBuSettings.domain";
import { ImportExportBuSettingsService } from "./importExportbuSettings.service";

export class ImportExportbuSettingsCommonController extends BaseComponentController {
    
    constructor(name: string, public importExportBuSettingsService: ImportExportBuSettingsService,
        public domain: ImportExportBuSettingsDomain, public tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, domain, tipSharedService);
    }

    onInit(): void {
        super.onInit();
    }
}