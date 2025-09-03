import DevExpress from "devextreme";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ApqSubscriptionDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqSubscriptionDeleteRequestDTO.model";
import { ApqSubscriptionInfoDTO } from "src/sm_client/app/common/dataservice/dto/apqSubscriptionInfoDTO.model";
import { ApqSubscriptionListRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqSubscriptionListRequestDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { TipProcessSubscriptionDataSource } from "../../tipProcessComponents/tip-process-subscription/tip-process-subscription-data-source";
import { SubscriptionParentInfo } from "../../tipProcessComponents/tip-process-subscription/tip-process-subscription.component";
export interface ApqSubscriptionParentInfo extends SubscriptionParentInfo {
    apqsn: number
}
export class ApqSubscriptionDataSource implements TipProcessSubscriptionDataSource<ApqSubscriptionInfoDTO, ApqSubscriptionParentInfo> {

    constructor(private angularDataService: AngularDataService) { }

    processNewSubscriptionRecord(record: ApqSubscriptionInfoDTO, parentInfo: ApqSubscriptionParentInfo): ApqSubscriptionInfoDTO {
        record.apqsn = parentInfo.apqsn;
        return record;
    }

    async getSubscriptionList(businessUnit: string, parentInfo: ApqSubscriptionParentInfo): Promise<ApqSubscriptionInfoDTO[]> {
        let params: ApqSubscriptionListRequestDTO = {
            "apqsn": parentInfo.apqsn,
            "businessUnit": businessUnit
        };
        const result = await firstValueFrom(this.angularDataService.getApqSubscriptionList(params));
        const data = result.body;
        if (data.message) {
            throw data.message;
        }
        return data.subscriptions;
    }

    processColumns(commonColumns: TipGridColumn[]): TipGridColumn[] {
        return commonColumns;
    }

    getPrimaryKey(record: ApqSubscriptionInfoDTO): number {
        return record.apqSubscriptionRelationPk;
    }

    async updateSaveSubscriptionRelation(record: ApqSubscriptionInfoDTO, isNew: boolean, businessUnit: string): Promise<ApqSubscriptionInfoDTO> {
        let params = {
            "apqSubscriptionRelation": record,
            "isNew": isNew,
            "businessUnit": businessUnit
        };
        const result = await firstValueFrom(this.angularDataService.updateSaveApqSubscriptionRelation(params));
        const data = result.body;
        if (data.message) {
            throw data.message;
        }
        return data.apqSubscriptionRelation;
    }

    async deleteSubscriptionRelation(record: ApqSubscriptionInfoDTO): Promise<any> {
        let params: ApqSubscriptionDeleteRequestDTO = {
            "apqsn": record.apqsn,
            "loginId": record.loginid,
            "businessUnit": record.businessUnit
        };
        const result = await firstValueFrom(this.angularDataService.deleteApqSubscriptionRelation(params));
        const data = result.body;
        if (data.message) {
            throw data.message;
        }
    }

    areSameRecord(recordA: ApqSubscriptionInfoDTO, recordB: ApqSubscriptionInfoDTO): boolean {
        if (recordA && recordB) {
            return recordA.apqSubscriptionRelationPk === recordB.apqSubscriptionRelationPk;
        } else {
            return false;
        }
    }
    
    setPrimaryKey(record: ApqSubscriptionInfoDTO, value: number): void {
        record.apqSubscriptionRelationPk = value;
    }

}