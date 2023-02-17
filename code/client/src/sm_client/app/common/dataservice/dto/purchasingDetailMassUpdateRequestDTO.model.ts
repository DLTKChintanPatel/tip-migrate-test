import { PurchasingDetailUpdatePo } from '../domain/purchasingDetailUpdatePo.model';
import { PurchasingDetailListRequestDTO } from '../dto/purchasingDetailListRequestDTO.model';
export interface PurchasingDetailMassUpdateRequestDTO {
    purchasingDetailRecords?: PurchasingDetailUpdatePo[];
    businessUnit?: string;
    masterBusinessUnit?: string;
    activateOutboundPoRouting?: string;
    newRouteCode?: string;
    newInspRequired?: string;
    loginId?: string;
    queryBuilderRequest?: PurchasingDetailListRequestDTO;
}