import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

import { BaseCommonCriteriaController } from "../../baseControllers/baseCommonCriteria.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AmCommonCriteriaDomain } from "./amCommonCriteria.domain";
import { AmCommonCriteriaService } from "./amCommonCriteria.service";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { ExtendedAmCommCrit } from "src/sm_client/app/common/dataservice/domain/amCommCrit.model";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { GetAuditCommonCriteriaListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAuditCommonCriteriaListRequestDTO.model";

export class AmCommonCriteriaCommonController extends BaseCommonCriteriaController {
    constructor(moduleName: string, angularDataService: AngularDataService, navigationService: NavigationService,
        public domain: AmCommonCriteriaDomain, public tipSharedService: TipSharedService, public amCommonCriteriaService: AmCommonCriteriaService, router: Router) {
        super(moduleName, angularDataService, navigationService, domain, tipSharedService, router);
    }

    getCommonCriteriaList(queryActiveInactive: boolean): Promise<ExtendedAmCommCrit[]> {
        let params = this.getListQeryParams(queryActiveInactive);

        return firstValueFrom(this.amCommonCriteriaService.getAmCommonCriteriaList( params )).then( data => {
            if ( data.message ) {
                let message = this.vari[0][data.message] || data.message;
                this.tipSharedService.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
                return null;
             } else {
                return data.auditCommonCriteriaList;
            }
        });
    }

    getListQeryParams(queryActiveInactive: boolean): GetAuditCommonCriteriaListRequestDTO {
        return {
            "businessUnit":   this.userData.businessUnit,
            "commonCritCode": this.domain.queryData.critCode || "",
            "description":    this.domain.queryData.critDesc || "",
            "rStatus":        this.domain.queryData.active ? 'A' : 'I',
            "usingChildren":  this.domain.queryData.usingChildren,
            "querActiveInactive": queryActiveInactive ? "T" : "F",
        };
    }
}