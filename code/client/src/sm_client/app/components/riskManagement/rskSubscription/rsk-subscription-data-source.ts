import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { RskSubscriptionDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/rskSubscriptionDeleteRequestDTO.model";
import { RskSubscriptionInfoDTO } from "src/sm_client/app/common/dataservice/dto/rskSubscriptionInfoDTO.model";
import { RskSubscriptionListRequestDTO } from "src/sm_client/app/common/dataservice/dto/rskSubscriptionListRequestDTO.model";
import { RskSubscriptionSaveUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/rskSubscriptionSaveUpdateRequestDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { TipProcessSubscriptionDataSource } from "../../tipProcessComponents/tip-process-subscription/tip-process-subscription-data-source";
import { SubscriptionParentInfo } from "../../tipProcessComponents/tip-process-subscription/tip-process-subscription.component";

export interface RskSubscriptionParentInfo extends SubscriptionParentInfo {
    rsksn: number
}

export class RskSubscriptionDataSource implements TipProcessSubscriptionDataSource<RskSubscriptionInfoDTO, RskSubscriptionParentInfo> {

    constructor(private angularDataService: AngularDataService) { }

    processNewSubscriptionRecord(record: RskSubscriptionInfoDTO, parentInfo: RskSubscriptionParentInfo): RskSubscriptionInfoDTO {
        record.rsksn = parentInfo.rsksn;
        return record;
    }

    async getSubscriptionList(businessUnit: string, parentInfo: RskSubscriptionParentInfo): Promise<RskSubscriptionInfoDTO[]> {
        let params: RskSubscriptionListRequestDTO = {
            "rsksn": parentInfo.rsksn,
            "businessUnit": businessUnit
        };
        const result = await firstValueFrom(this.angularDataService.getRskSubscriptionList(params));
        const data = result.body;
        if (data.message) {
            throw data.message;
        }
        return data.subscriptions;
    }

    processColumns(commonColumns: TipGridColumn[]): TipGridColumn[] {
        return commonColumns;
    }

    getPrimaryKey(record: RskSubscriptionInfoDTO): number {
        return record.rskSubscriptionRelationPk;
    }

    async updateSaveSubscriptionRelation(record: RskSubscriptionInfoDTO, isNew: boolean, businessUnit: string): Promise<RskSubscriptionInfoDTO> {
        let params : RskSubscriptionSaveUpdateRequestDTO = {
            "rskSubscriptionRelation": record,
            "isNew": isNew,
            "businessUnit": businessUnit
        };
        const result = await firstValueFrom(this.angularDataService.updateSaveRskSubscriptionRelation(params));
        const data = result.body;
        if (data.message) {
            throw data.message;
        }
        return data.rskSubscriptionRelation;
    }

    async deleteSubscriptionRelation(record: RskSubscriptionInfoDTO): Promise<any> {
        let params: RskSubscriptionDeleteRequestDTO = {
            "rsksn": record.rsksn,
            "loginId": record.loginid,
            "businessUnit": record.businessUnit
        };
        const result = await firstValueFrom(this.angularDataService.deleteRskSubscriptionRelation(params));
        const data = result.body;
        if (data.message) {
            throw data.message;
        }
    }

    areSameRecord(recordA: RskSubscriptionInfoDTO, recordB: RskSubscriptionInfoDTO): boolean {
        return recordA.rskSubscriptionRelationPk === recordB.rskSubscriptionRelationPk;
    }
    
    setPrimaryKey(record: RskSubscriptionInfoDTO, value: number): void {
        record.rskSubscriptionRelationPk = value;
    }

}