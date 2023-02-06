import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseDTO } from "src/sm_client/app/common/dataservice/dto/baseDTO.model";
import { CmSubscriptionDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/cmSubscriptionDeleteRequestDTO.model";
import { CmSubscriptionInfoDTO } from "src/sm_client/app/common/dataservice/dto/cmSubscriptionInfoDTO.model";
import { CmSubscriptionListRequestDTO } from "src/sm_client/app/common/dataservice/dto/cmSubscriptionListRequestDTO.model";
import { CmSubscriptionSaveUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/cmSubscriptionSaveUpdateRequestDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";
import { TipProcessSubscriptionDataSource } from "../../tipProcessComponents/tip-process-subscription/tip-process-subscription-data-source";
import { SubscriptionParentInfo } from "../../tipProcessComponents/tip-process-subscription/tip-process-subscription.component";

export interface CmSubscriptionParentInfo extends SubscriptionParentInfo {
    cmsn: number
}

export class CmSubscriptionDataSource implements TipProcessSubscriptionDataSource<CmSubscriptionInfoDTO, CmSubscriptionParentInfo> {

    constructor(private angularDataService: AngularDataService) { }

    processNewSubscriptionRecord(record: CmSubscriptionInfoDTO, parentInfo: CmSubscriptionParentInfo): CmSubscriptionInfoDTO {
        record.cmsn = parentInfo.cmsn;
        return record;
    }

    async getSubscriptionList(businessUnit: string, parentInfo: CmSubscriptionParentInfo): Promise<CmSubscriptionInfoDTO[]> {
        let params: CmSubscriptionListRequestDTO = {
            "cmsn": parentInfo.cmsn,
            "businessUnit": businessUnit
        };
        const result = await firstValueFrom(this.angularDataService.getCmSubscriptionList(params))
        const data = result.body;
        if (data.message) {
            throw data.message;
        }
        return data.subscriptions;
    }

    processColumns(commonColumns: TipGridColumn[]): TipGridColumn[] {
        return commonColumns;
    }

    getPrimaryKey(record: CmSubscriptionInfoDTO): number {
        return record.cmSubscriptionRelationPk;
    }

    async updateSaveSubscriptionRelation(record: CmSubscriptionInfoDTO, isNew: boolean, businessUnit: string): Promise<CmSubscriptionInfoDTO> {
        let params : CmSubscriptionSaveUpdateRequestDTO = {
            "cmSubscriptionRelation": record,
            "isNew": isNew,
            "businessUnit": businessUnit
        };
        const result = await firstValueFrom(this.angularDataService.updateSaveCmSubscriptionRelation(params));
        const data = result.body;
        if (data.message) {
            throw data.message;
        }
        return data.cmSubscriptionRelation;
    }

    async deleteSubscriptionRelation(record: CmSubscriptionInfoDTO): Promise<any> {
        let params: CmSubscriptionDeleteRequestDTO = {
            "cmsn": record.cmsn,
            "loginId": record.loginid,
            "businessUnit": record.businessUnit
        };
        const result = await firstValueFrom(this.angularDataService.deleteCmSubscriptionRelation(params));
        const data = result.body;
        if (data.message) {
            throw data.message;
        }
    }

    areSameRecord(recordA: CmSubscriptionInfoDTO, recordB: CmSubscriptionInfoDTO): boolean {
        return recordA.cmSubscriptionRelationPk === recordB.cmSubscriptionRelationPk;
    }
    
    setPrimaryKey(record: CmSubscriptionInfoDTO, value: number): void {
        record.cmSubscriptionRelationPk = value;
    }

}