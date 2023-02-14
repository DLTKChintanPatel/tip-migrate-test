import { Component } from "@angular/core";
import lodash from "lodash";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDate, frmtDateDetailedToDate } from "src/sm_client/app/utils/dateUtils";
import BaseComponentController from "../../baseComponent.controller";
import { MdWorkOrderDomain } from "./mdWorkOrder.domain";

export class MdWorkOrderCommonController extends BaseComponentController {

    constructor(public name: string,public domain: MdWorkOrderDomain,public tipSharedService: TipSharedService, service?: any) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
        this.activate();
    }


    workOrderScreen () {
        this.tipSharedService.uiRouter.stateService.go("app.masterdata.mdworkorder.woquery");
    }

    convertDates( elem ) {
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
            elem.dateModifiedRouting = frmtDateDetailedToDate(new Date(elem.dateModifiedRouting));
        }
        if ( elem.hostLastImportDate ) {
            elem.hostLastImportDate = new Date(elem.hostLastImportDate);
        }
    }

    convertDatesForServer( elem ) {
        let newElem = lodash.cloneDeep(elem);
        if ( newElem.adddate ) {
            newElem.adddate = dateToFrmtDate(newElem.adddate);
        }
        if ( newElem.jobdate ) {
            newElem.jobdate = dateToFrmtDate(newElem.jobdate);
        }
        if ( newElem.schCompleteDate ) {
            newElem.schCompleteDate = dateToFrmtDate(newElem.schCompleteDate);
        }
        if ( newElem.configEffDate ) {
            newElem.configEffDate = dateToFrmtDate(newElem.configEffDate);
        }
        if ( newElem.dateModifiedRouting ) {
            newElem.dateModifiedRouting = frmtDateDetailedToDate(newElem.dateModifiedRouting);
        }
        if ( newElem.hostLastImportDate ) {
            newElem.hostLastImportDate = dateToFrmtDate(newElem.hostLastImportDate);
        }
        return newElem;
    }
}