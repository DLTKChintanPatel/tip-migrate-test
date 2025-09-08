import { Router } from '@angular/router';
import { IpSkipLotDomain } from './ipSkipLot.domain';
import BaseComponentController from '../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { IpSkipLot } from 'src/sm_client/app/common/dataservice/domain/ipSkipLot.model';
import { dateToFrmtDate, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

export class IpSkipLotCommonController extends BaseComponentController {

    domain: IpSkipLotDomain;
    constructor(name: string, ipSkipLotDomain: IpSkipLotDomain, tipSharedService: TipSharedService, router: Router) {
        super("ipSkipLot", tipSharedService.angularDataService, tipSharedService.navigationService, ipSkipLotDomain, tipSharedService, router);
        this.domain = ipSkipLotDomain;
    }
    onInit(): void {
        this.domain.onBusinessUnitUpdated(this.userData);
        super.onInit();
    }

    navToQueryTab() {
        this.router.navigate(['/app/ipskiplot/ipskiplotquery']);
    }

    navToListTab() {
        this.router.navigate(['/app/ipskiplot/ipskiplotlist']);
    }

    navToFormViewTab() {
        this.domain.resetAuditTrail();
        this.router.navigate(['/app/ipskiplot/ipskiplotformview']);
    }

    formatRecordToView(record: IpSkipLot): IpSkipLot {
        if (record) {
            let dateFields = [ 'lastSkipDate', 'lastInspection', 'dateModified' ];

            dateFields.forEach(fieldName => {
                record[fieldName] = frmtDateToDate(record[fieldName]);
            });
        }

        return record;
    }

    formatRecordToSave(record: IpSkipLot): IpSkipLot {
        if (record) {
            let dateFields = [ 'lastSkipDate', 'lastInspection', 'dateModified' ];
            let upperCaseFields = [ 'partNumber', 'operationCode', 'partRevision', 'partGroup' ];

            dateFields.forEach(fieldName => {
                record[fieldName] = dateToFrmtDate(record[fieldName]);
            });

            upperCaseFields.forEach(fieldName => {
                record[fieldName] = isNullOrEmpty(record[fieldName]) ? "" : record[fieldName].toUpperCase();
            });
        }

        return record;
    }
}