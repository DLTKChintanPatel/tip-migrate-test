import BaseComponentController from '../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CommonCalibrationDomain } from './commonCalibration.domain';
import { CommonCalibrationService } from './commonCalibration.svc';
import { BaseCommonCriteriaController } from '../../baseControllers/baseCommonCriteria.controller';
import { GtCommCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommCritRequestDTO.model';
import { prepareCheckboxParams } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GtCommCritResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommCritResponseDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { Router } from '@angular/router';

export class CommonCalibrationCommonController extends BaseCommonCriteriaController {

    constructor(public name: string, public domain: CommonCalibrationDomain, public commonCalibrationService: CommonCalibrationService,  public tipSharedService: TipSharedService, public router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
    }

    showWarningMessage(msg: string, decision: string) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    queryActiveRecords(): Promise<GtCommCritResponseDTO> {
        let params = this.getQueryTabRequestParams();
        return this.performQuery(params);
    }

    queryFromAllRecordsByCritCode(critCode: string): Promise<GtCommCritResponseDTO> {
        let params = this.getValidationRequestParams(critCode);
        return this.performQuery(params);
    }

    performQuery(params: GtCommCritRequestDTO): Promise<GtCommCritResponseDTO> {
        return firstValueFrom(this.commonCalibrationService.getCommonCalibration(params)).then(data => {
            if(data.message) {
                this.showWarningMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                return null;
            } else {
                return data;
            }
        })
    }

    getQueryTabRequestParams(): GtCommCritRequestDTO {
        return {
            "businessUnit":          this.userData.businessUnit,
            "critCode":              this.domain.queryData.critCode,
            "skillLevel":            this.domain.queryData.skillLevel,
            "critDesc":              this.domain.queryData.critDesc,
            "classification":        this.domain.queryData.classification,
            "newArticle":            prepareCheckboxParams(this.domain.queryData, "newArticle"),
            "calArticle":            prepareCheckboxParams(this.domain.queryData, "calArticle"),
            "appliesToPmNewArticle": prepareCheckboxParams(this.domain.queryData, "appliesToPmNewArticle"),
            "appliesToPmQuarterly":  prepareCheckboxParams(this.domain.queryData, "appliesToPmQuarterly"),
            "appliesToPmUses":       prepareCheckboxParams(this.domain.queryData, "appliesToPmUses"),
            "appliesToPmWeekly":     prepareCheckboxParams(this.domain.queryData, "appliesToPmWeekly"),
            "appliesToPmSemiAnnual": prepareCheckboxParams(this.domain.queryData, "appliesToPmSemiAnnual"),
            "appliesToPmIntervals":  prepareCheckboxParams(this.domain.queryData, "appliesToPmIntervals"),
            "appliesToPmMonthly":    prepareCheckboxParams(this.domain.queryData, "appliesToPmMonthly"),
            "appliesToPmAnnual":     prepareCheckboxParams(this.domain.queryData, "appliesToPmAnnual"),
        };
    }

    getValidationRequestParams(critCode: string): GtCommCritRequestDTO {
        return {
            "businessUnit":          this.userData.businessUnit,
            "critCode":              critCode,
            "getInactiveRecord":     'T'
        };
    }
}