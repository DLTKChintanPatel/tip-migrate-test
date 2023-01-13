import DataService from '../../../common/dataservice/dataservice';
// import AngularDataService from '../../../common/dataservice/angulardataservice';

import { UIRouter } from '@uirouter/angular';
import { IpSkipLotDomain } from './ipSkipLot.domain';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { IpSkipLotService } from './ipSkipLot.service';
import { Inject } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

export interface FindFormParams {
    appliesTo: [];
    unsetAll: boolean;
}
export class IpSkipLotCommonController extends BaseComponentController {

    constructor(name: string, dataService: DataService, uiRouter: UIRouter, ipSkipLotDomain: IpSkipLotDomain, tipSharedService: TipSharedService,) {
        super("ipSkipLot", dataService, uiRouter, ipSkipLotDomain, tipSharedService);
    }

    //Convert date object into detailed date string (mm/dd/yyyy)
    dateToFrmtDate(dateObj: Date) : string | undefined {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            let frmtDate = (month + '/' + day + '/' + year);
            return frmtDate;
        } else {
            return undefined;
        }
    }

    /** Convert string date into javascript object */
    frmtDateToDate(strDate: string, ignoreSeconds?: boolean) : Date | null {
        if (strDate) {
            let date = new Date(strDate);
            if (ignoreSeconds) {
                date.setSeconds(0);
            }
            return date;
        } else {
            return null;
        }
        
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.ipskiplot.ipskiplotquery');
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.ipskiplot.ipskiplotlist');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.ipskiplot.ipskiplotformview');
    }
}