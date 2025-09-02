import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseDTO } from "src/sm_client/app/common/dataservice/dto/baseDTO.model";
import { NcSubscriptionDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncSubscriptionDeleteRequestDTO.model";
import { NcSubscriptionInfoDTO } from "src/sm_client/app/common/dataservice/dto/ncSubscriptionInfoDTO.model";
import { NcSubscriptionListRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncSubscriptionListRequestDTO.model";
import { NcSubscriptionSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncSubscriptionSaveRequestDTO.model";
import { NcSubscriptionUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncSubscriptionUpdateRequestDTO.model";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { TipProcessSubscriptionDataSource } from "../../tipProcessComponents/tip-process-subscription/tip-process-subscription-data-source";
import { SubscriptionParentInfo } from "../../tipProcessComponents/tip-process-subscription/tip-process-subscription.component";

export interface NcSubscriptionParentInfo extends SubscriptionParentInfo {
    ncsn: number
}

export class NcSubscriptionDataSource implements TipProcessSubscriptionDataSource<NcSubscriptionInfoDTO, NcSubscriptionParentInfo> {

    constructor(private angularDataService: AngularDataService) { }

    processNewSubscriptionRecord(record: NcSubscriptionInfoDTO, parentInfo: NcSubscriptionParentInfo): NcSubscriptionInfoDTO {
        record.ncsn = parentInfo.ncsn;
        return record;
    }

    async getSubscriptionList(businessUnit: string, parentInfo: NcSubscriptionParentInfo): Promise<NcSubscriptionInfoDTO[]> {
        let params: NcSubscriptionListRequestDTO = {
            "ncsn": parentInfo.ncsn,
            "businessUnit": businessUnit
        };
        const result = await firstValueFrom(this.angularDataService.getNcSubscriptionList(params));
        const data = result.body;
        if (data.message) {
            throw data.message;
        }
        return data.subscriptions;
    }

    processColumns(commonColumns: TipGridColumn[]): TipGridColumn[] {
        return commonColumns;
    }

    getPrimaryKey(record: NcSubscriptionInfoDTO): number {
        return record.ncSubscriptionRelationPk;
    }

    async updateSaveSubscriptionRelation(record: NcSubscriptionInfoDTO, isNew: boolean, businessUnit: string): Promise<NcSubscriptionInfoDTO> {
        let data: BaseDTO;
        if (isNew) {
            let params: NcSubscriptionSaveRequestDTO = {
                "relation": {
                    "ncSubscriptionRelationPk": 0,
                    "ncsn":                     record.ncsn,
                    "loginid":                  record.loginId,
                    "businessUnit":             record.businessUnit,
                    "subscriptionIdent":        record.subscriptionIdent
                },
                "businessUnit": businessUnit
            };
            const result = await firstValueFrom(this.angularDataService.saveNcSubscriptionRelation(params));
            data = result.body;
        } else {
            let params: NcSubscriptionUpdateRequestDTO = {
                "ncSubscriptionRelationPk": record.ncSubscriptionRelationPk,
                "loginId":                  record.loginId,
                "subscriptionIdent":        record.subscriptionIdent,
                "businessUnit":             businessUnit
            };
            const result = await firstValueFrom(this.angularDataService.updateNcSubscriptionRelation(params));
            data = result.body;
        }
        if (data.message) {
            throw data.message;
        }
        return this.getNcSubscription(record.ncsn, record.loginId, businessUnit);
    }

    async deleteSubscriptionRelation(record: NcSubscriptionInfoDTO): Promise<void> {
        let params: NcSubscriptionDeleteRequestDTO = {
            "ncsn": record.ncsn,
            "loginId": record.loginId,
            "businessUnit": record.businessUnit
        };
        const result = await firstValueFrom(this.angularDataService.deleteNcSubscriptionRelation(params));
        const data = result.body;
        if (data.message) {
            throw data.message;
        }
    }

    async getNcSubscription(ncsn: number, loginId: string, businessUnit: string): Promise<NcSubscriptionInfoDTO> {
        let params: NcSubscriptionListRequestDTO = {
            "ncsn":         ncsn,
            "loginId":      loginId,
            "businessUnit": businessUnit
        };
        const result = await firstValueFrom(this.angularDataService.getNcSubscriptionList(params));
        const data = result.body;
        let response = null;
        if (data.message) {
            throw data.message;
        } else if (!listNullOrEmpty(data.subscriptions)) {
            response = data.subscriptions.find(sub => sub.loginId == loginId && sub.ncsn == ncsn && sub.businessUnit == businessUnit);
        }
        return response;
    }

    areSameRecord(recordA: NcSubscriptionInfoDTO, recordB: NcSubscriptionInfoDTO): boolean {
        return recordA.ncSubscriptionRelationPk === recordB.ncSubscriptionRelationPk;
    }
    
    setPrimaryKey(record: NcSubscriptionInfoDTO, value: number): void {
        record.ncSubscriptionRelationPk = value;
    }

}