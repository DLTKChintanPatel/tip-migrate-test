import { FmeSubscriptionDeleteRequestDTO } from './src/sm_client/app/common/dataservice/dto/fmeSubscriptionDeleteRequestDTO.model';
import { FmeSubscriptionSaveUpdateRequestDTO } from './src/sm_client/app/common/dataservice/dto/fmeSubscriptionSaveUpdateRequestDTO.model';
import { FmeSubscriptionListRequestDTO } from './src/sm_client/app/common/dataservice/dto/fmeSubscriptionListRequestDTO.model';
import { FmeSubscriptionInfoDTO } from './src/sm_client/app/common/dataservice/dto/fmeSubscriptionInfoDTO.model';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { TipProcessSubscriptionDataSource } from "../../tipProcessComponents/tip-process-subscription/tip-process-subscription-data-source";
import { SubscriptionParentInfo } from "../../tipProcessComponents/tip-process-subscription/tip-process-subscription.component";

export interface FmeSubscriptionParentInfo extends SubscriptionParentInfo {
    fmesn: number
}

export class FmeSubscriptionDataSource implements TipProcessSubscriptionDataSource<FmeSubscriptionInfoDTO, FmeSubscriptionParentInfo> {

    constructor(private angularDataService: AngularDataService) { }

    processNewSubscriptionRecord(record: FmeSubscriptionInfoDTO, parentInfo: FmeSubscriptionParentInfo): FmeSubscriptionInfoDTO {
        record.fmesn = parentInfo.fmesn;
        return record;
    }

    async getSubscriptionList(businessUnit: string, parentInfo: FmeSubscriptionParentInfo): Promise<FmeSubscriptionInfoDTO[]> {
        let params: FmeSubscriptionListRequestDTO = {
            "fmesn": parentInfo.fmesn,
            "businessUnit": businessUnit
        };
        const result = await firstValueFrom(this.angularDataService.getFmeSubscriptionList(params))
        const data = result.body;
        if (data.message) {
            throw data.message;
        }
        return data.subscriptions;
    }

    processColumns(commonColumns: TipGridColumn[]): TipGridColumn[] {
        return commonColumns;
    }

    getPrimaryKey(record: FmeSubscriptionInfoDTO): number {
        return record.fmeSubscriptionRelationPk;
    }

    async updateSaveSubscriptionRelation(record: FmeSubscriptionInfoDTO, isNew: boolean, businessUnit: string): Promise<FmeSubscriptionInfoDTO> {
        let params : FmeSubscriptionSaveUpdateRequestDTO = {
            "fmeSubscriptionRelation": record,
            "isNew": isNew,
            "businessUnit": businessUnit
        };
        const result = await firstValueFrom(this.angularDataService.updateSaveFmeSubscriptionRelation(params));
        const data = result.body;
        if (data.message) {
            throw data.message;
        }
        return data.fmeSubscriptionRelation;
    }

    async deleteSubscriptionRelation(record: FmeSubscriptionInfoDTO): Promise<any> {
        let params: FmeSubscriptionDeleteRequestDTO = {
            "fmesn": record.fmesn,
            "loginId": record.loginid,
            "businessUnit": record.businessUnit
        };
        const result = await firstValueFrom(this.angularDataService.deleteFmeSubscriptionRelation(params));
        const data = result.body;
        if (data.message) {
            throw data.message;
        }
    }

    areSameRecord(recordA: FmeSubscriptionInfoDTO, recordB: FmeSubscriptionInfoDTO): boolean {
        return recordA?.fmeSubscriptionRelationPk === recordB?.fmeSubscriptionRelationPk;
    }
    
    setPrimaryKey(record: FmeSubscriptionInfoDTO, value: number): void {
        record.fmeSubscriptionRelationPk = value;
    }
}