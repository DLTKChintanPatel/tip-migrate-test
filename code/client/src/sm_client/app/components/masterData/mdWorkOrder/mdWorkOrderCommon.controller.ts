import * as lodash from 'lodash';
import { Router } from '@angular/router';
import { GWorkOrders } from "src/sm_client/app/common/dataservice/domain/gWorkOrders.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDate, dateToFrmtDateDetailedWithoutAmPm } from "src/sm_client/app/utils/dateUtils";
import BaseComponentController from "../../baseComponent.controller";
import { MdWorkOrderDomain, WorkOrderQueryResultMod } from "./mdWorkOrder.domain";

export class MdWorkOrderCommonController extends BaseComponentController {

    constructor(public name: string, public domain: MdWorkOrderDomain, public tipSharedService: TipSharedService, protected router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
        this.activate();
    }

    workOrderScreen () {
        this.router.navigate(["app.masterdata.mdworkorder.woquery"]);
    }

    convertDates( elem: WorkOrderQueryResultMod ) {
        if ( elem.adddate ) {
            elem.adddate = new Date(elem.adddate);
        }
        if ( elem.jobdate ) {
            elem.jobdate = new Date(elem.jobdate);
        }
        if ( elem.schCompleteDate ) {
            elem.schCompleteDate = new Date(elem.schCompleteDate);
        }
        if ( elem.configEffDate ) {
            elem.configEffDate = new Date(elem.configEffDate);
        }
        if ( elem.dateModifiedRouting ) {
            elem.dateModifiedRouting = dateToFrmtDateDetailedWithoutAmPm(new Date(elem.dateModifiedRouting));
        }
        if ( elem.hostLastImportDate ) {
            elem.hostLastImportDate = new Date(elem.hostLastImportDate);
        }
    }

    convertDatesForServer( elem: WorkOrderQueryResultMod ): GWorkOrders {
        let newElem: any = lodash.cloneDeep(elem);
        if ( newElem.adddate ) {
            newElem.adddate = dateToFrmtDate(newElem.adddate);
        }
        if ( newElem.jobdate ) {
            newElem.jobdate = dateToFrmtDate(newElem.jobdate);
        }
        if ( newElem.schCompleteDate ) {
            newElem.schCompleteDate = dateToFrmtDateDetailedWithoutAmPm(newElem.schCompleteDate);
        }
        if ( newElem.configEffDate ) {
            newElem.configEffDate = dateToFrmtDate(newElem.configEffDate);
        }
        if ( newElem.dateModifiedRouting ) {
            newElem.dateModifiedRouting = dateToFrmtDateDetailedWithoutAmPm(newElem.dateModifiedRouting);
        }
        if ( newElem.hostLastImportDate ) {
            newElem.hostLastImportDate = dateToFrmtDate(newElem.hostLastImportDate);
        }
        return newElem;
    }
}