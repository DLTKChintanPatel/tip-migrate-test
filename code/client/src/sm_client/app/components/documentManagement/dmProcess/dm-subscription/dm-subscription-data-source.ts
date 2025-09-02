import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { DmGetDocumentSubscriptionRelRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmGetDocumentSubscriptionRelRequestDTO.model";
import { DmSubscriptionDTO } from "src/sm_client/app/common/dataservice/dto/dmSubscriptionDTO.model";
import { DmUpdateSubscriptionRelRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmUpdateSubscriptionRelRequestDTO.model";
import * as lodash from 'lodash';
import { DmGetDocumentSubscriptionRelResponseDTO } from "src/sm_client/app/common/dataservice/dto/dmGetDocumentSubscriptionRelResponseDTO.model";
import { SubscriptionParentInfo } from "../../../tipProcessComponents/tip-process-subscription/tip-process-subscription.component";
import { TipProcessSubscriptionDataSource } from "../../../tipProcessComponents/tip-process-subscription/tip-process-subscription-data-source";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

export interface DmSubscriptionParentInfo extends SubscriptionParentInfo {
    dmsn: number
}

export class DmSubscriptionDataSource implements TipProcessSubscriptionDataSource<DmSubscriptionDTO, DmSubscriptionParentInfo> {

    constructor(private angularDataService: AngularDataService) { }

    processNewSubscriptionRecord(record: DmSubscriptionDTO, parentInfo: DmSubscriptionParentInfo): DmSubscriptionDTO {
        record.dmsn = parentInfo.dmsn;
        return record;
    }

    async getSubscriptionList(businessUnit: string, parentInfo: DmSubscriptionParentInfo): Promise<DmSubscriptionDTO[]> {
        let params: DmGetDocumentSubscriptionRelRequestDTO = {
            "dmsn": parentInfo.dmsn,
            "businessUnit": businessUnit
        };
        const result = await firstValueFrom(this.angularDataService.getDocumentSubscriptionRel(params));
        const data = result.body;
        if (data.message) {
            throw data.message;
        }
        return data.dmSubscriptionRel;
    }

    processColumns(commonColumns: TipGridColumn[]): TipGridColumn[] {
        return commonColumns;
    }

    getPrimaryKey(record: DmSubscriptionDTO): number {
        return record.dmSubscriptionRelationPk;
    }

    async updateSaveSubscriptionRelation(record: DmSubscriptionDTO, isNew: boolean, businessUnit: string): Promise<DmSubscriptionDTO> {
        let data: DmGetDocumentSubscriptionRelResponseDTO;
        let params: DmUpdateSubscriptionRelRequestDTO = {
            "dmsn":              record.dmsn,
            "isDeleting":        false,
            "dmSubscriptionRel": lodash.cloneDeep(record),
            "businessUnit":      businessUnit,
        };
        const result = await firstValueFrom(this.angularDataService.updateDmSubscription(params));
        data = result.body;
        if (data.message) {
            throw data.message;
        }
        return this.getDmSubscription(data.dmSubscriptionRel, record.dmsn, record.loginId, record.businessUnit);
    }

    async deleteSubscriptionRelation(record: DmSubscriptionDTO): Promise<void> {
        let params: DmUpdateSubscriptionRelRequestDTO = {
            "dmsn":              record.dmsn,
            "isDeleting":        true,
            "dmSubscriptionRel": lodash.cloneDeep(record),
            "businessUnit":      record.businessUnit,
        };
        const result = await firstValueFrom(this.angularDataService.updateDmSubscription(params));
        const data = result.body;
        if (data.message) {
            throw data.message;
        }
    }

    getDmSubscription(subscriptionList: DmSubscriptionDTO[], dmsn: number, loginId: string, businessUnit: string): DmSubscriptionDTO {
        return subscriptionList.find(sub => sub.loginId == loginId && sub.dmsn == dmsn && sub.businessUnit == businessUnit);
    }

    areSameRecord(recordA: DmSubscriptionDTO, recordB: DmSubscriptionDTO): boolean {
        return recordA.dmSubscriptionRelationPk === recordB.dmSubscriptionRelationPk;
    }
    
    setPrimaryKey(record: DmSubscriptionDTO, value: number): void {
        record.dmSubscriptionRelationPk = value;
    }

}