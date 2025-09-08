import { Router } from '@angular/router';
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import {TipSharedService} from "src/sm_client/app/sharedTools/tipSharedService.service";
import {TraceableConfigurationDomain} from "../traceableConfiguration.domain";

export class TcManageIndentureCommmonController extends BaseComponentController {
    domain: TraceableConfigurationDomain;
    navigationService: NavigationService;

    constructor(name: string, traceableConfigurationDomain: TraceableConfigurationDomain, tipSharedService: TipSharedService, protected router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, traceableConfigurationDomain, tipSharedService, router);
        this.domain = traceableConfigurationDomain;
        // Removed UI-Router reference - replaced with NavigationService

        this.setAccess();
    }

    navToTab(url: string, reload?: boolean): void {
        if (reload) {
            this.router.navigate([this.navigationService.getRouteForState(url)], { queryParams: {reload:url} });
        } else {
            this.router.navigate([this.navigationService.getRouteForState(url)]);
        }

    }

    setAccess(): void {
        this.validateUnAuthorizedAccess(this.domain.getMenuAccessKey(), "NOT_AUTHORIZED");
        this.domain.accessType = this.userData.menuAccessMap.SNfrmSnConfiguration5 ? this.userData.menuAccessMap.SNfrmSnConfiguration5.accessType : 'V';
        if (this.domain.accessType && this.domain.accessType == 'E') {
            this.domain.setViewOnly(false);
        } else {
            this.domain.setViewOnly(true);
        }
    }

    showWarningMessage(msg: string) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    moveToRelatedScreenOnGridClick(recordSn, moduleName) : void {
        if (recordSn && !this.domain.isShopFloorTc) {
            let recordSnList = [];
            switch (moduleName) {
                case "NC":
                    recordSnList.push({ "ncnumber": recordSn });
                    if (recordSnList.length > 0) {
                        this.generateNcQueryDataAndMove(recordSnList);
                    }
                    break;
                case "RI":
                    recordSnList.push({ "receiverNumber": recordSn });
                    if (recordSnList.length > 0) {
                        this.generateRiQueryDataAndMove(recordSnList);
                    }
                    break;
                case "IP":
                    recordSnList.push({ "ipsn": recordSn });
                    if (recordSnList.length > 0) {
                        this.generateIpQueryDataAndMove(recordSnList);
                    }
                    break;
                default:
                    break;
            }
        }
    }
    generateNcQueryDataAndMove(ncList) : void {
        let params = {
            "queryType": "NC",
            "conditions": ""
        };
        let cond = {
            "relation":   "AND",
            "conditions": [
                {
                    "columnValue":    115,
                    "operationValue": "10",
                    "criteriaValue":  [ ]
                }]
        };
        cond.conditions[0].criteriaValue = ncList.map(elem => elem.ncnumber);
        params.conditions = JSON.stringify(cond);
        // this.router.navigate(['/app/nonconformance/nclist'], { queryParams: { "data": { "params": params } }  });
        this.openInNewWindow('app.nonconformance.nclist', params);
    }

    generateRiQueryDataAndMove(riRecList) : void {
        let params = {
            "queryType": "RI",
            "conditions": ""
        };
        let cond = {
            "relation":   "AND",
            "conditions": [
                {
                    "columnValue":    385,
                    "operationValue": "10",
                    "criteriaValue":  [ ]
                }]
        };
        cond.conditions[0].criteriaValue = riRecList.map(elem => elem.receiverNumber);
        params.conditions = JSON.stringify(cond);
        // this.router.navigate(['/app/receivinginspection/receivinginspectionlist'], { queryParams: { "data": { "params": params } }  });
        this.openInNewWindow('app.receivinginspection.receivinginspectionlist', params);
    }

    generateIpQueryDataAndMove(ipRecList) : void {
        let params = {
            "queryType": "IP",
            "conditions": ""
        };
        let cond = {
            "relation":   "AND",
            "conditions": [
                {
                    "columnValue":    532,
                    "operationValue": "10",
                    "criteriaValue":  [ ]
                }]
        };
        cond.conditions[0].criteriaValue = ipRecList.map(elem => elem.ipsn);
        params.conditions = JSON.stringify(cond);
        // this.router.navigate(['/app/ipinspect/ipinspectlist'], { queryParams: { "data": { "params": params } }  });
        this.openInNewWindow('app.ipinspect.ipinspectlist', params);
    }

    openInNewWindow(state, query) : void {
        let link = window.location.href;
        let split = link.split("/", 3);
        let clipboardLink = "%http%//%url%/TipQAWeb/views/index.spa.html?state=%state%&query=%query%&module=TC#!/app/transfer";
        clipboardLink = clipboardLink.replace("%http%", split[0]);
        clipboardLink = clipboardLink.replace("%url%", split[2]);
        clipboardLink = clipboardLink.replace("%state%", state);
        clipboardLink = clipboardLink.replace("%query%", encodeURIComponent(JSON.stringify(query)));
        window.open(clipboardLink, "_blank");
    }
}
