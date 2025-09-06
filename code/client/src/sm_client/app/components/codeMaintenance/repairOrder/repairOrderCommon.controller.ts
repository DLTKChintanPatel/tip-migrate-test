import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';
import BaseComponentController from '../../baseComponent.controller';
import { RepairOrderDomain } from './repairOrder.domain';
import { GRepairOrders } from 'src/sm_client/app/common/dataservice/domain/gRepairOrders.model';
import { dateToFrmtDate, dateToFrmtDateYyyyMmDd } from 'src/sm_client/app/utils/dateUtils'; 
 
export class RepairOrderCommonController extends BaseComponentController {
    domain: RepairOrderDomain;
    dateTypes: string[];

    constructor(name: string, repairOrderDomain: RepairOrderDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, null, tipSharedService, router);
        this.domain = repairOrderDomain;
        this.dateTypes = ['dateCreated', 'dateClosed', 'resolveByDate', 'promiseDate'];
    }

    convertDataForServer(record: GRepairOrders) {
        for (let dateType of this.dateTypes) {
            record[dateType] = record[dateType] ? dateToFrmtDate(record[dateType]) : null;
        }
    }

    convertDataForUI(record: GRepairOrders) {
        for (let dateType of this.dateTypes) {
            record[dateType] = record[dateType] ? new Date(dateToFrmtDateYyyyMmDd(record[dateType])) : null;
        }
    }
}
