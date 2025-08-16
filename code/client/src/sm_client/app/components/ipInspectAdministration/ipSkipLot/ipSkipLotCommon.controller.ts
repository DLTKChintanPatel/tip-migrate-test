import { IpSkipLotDomain } from './ipSkipLot.domain';
import BaseComponentController from '../../baseComponent.controller';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import { IpSkipLot } from '../../../common/dataservice/domain/ipSkipLot.model';
import { dateToFrmtDate, frmtDateToDate } from '../../../utils/dateUtils';
import { isNullOrEmpty } from '../../../utils/objectUtils';

export class IpSkipLotCommonController extends BaseComponentController {

    domain: IpSkipLotDomain;
    constructor(name: string, ipSkipLotDomain: IpSkipLotDomain, tipSharedService: TipSharedService,) {
        super("ipSkipLot", tipSharedService.angularDataService, tipSharedService.uiRouter, ipSkipLotDomain, tipSharedService);
        this.domain = ipSkipLotDomain;
    }
    onInit(): void {
        this.domain.onBusinessUnitUpdated(this.userData);
        super.onInit();
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.ipskiplot.ipskiplotquery');
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.ipskiplot.ipskiplotlist');
    }

    navToFormViewTab() {
        this.domain.resetAuditTrail();
        this.uiRouter.stateService.go('app.ipskiplot.ipskiplotformview');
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