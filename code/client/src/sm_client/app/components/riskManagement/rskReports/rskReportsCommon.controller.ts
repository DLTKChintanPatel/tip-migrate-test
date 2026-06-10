import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { RskReportsDomain } from "./rskReports.domain";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { RskReportsService } from "../../riskManagement/rskReports/rskReports.service";

export class RskReportsCommonController extends BaseComponentController {
    constructor(
        name: string,
        readonly rskReportsService: RskReportsService,
        navigationService: NavigationService,
        readonly domain: RskReportsDomain,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super(name, tipSharedService.angularDataService, navigationService, domain, tipSharedService, router);
    }

    getRskTypes() {
        this.domain.activeRskTypes.set([]);
        this.domain.allRskTypes.set([]);
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.rskReportsService.getRskTypesForReport(params)).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return Promise.resolve(false);
            } else {
                this.domain.activeRskTypes.set(data.activeRskTypes);
                this.domain.allRskTypes.set(data.allRskTypes);
                return Promise.resolve(true);
            }
        });
    }
}