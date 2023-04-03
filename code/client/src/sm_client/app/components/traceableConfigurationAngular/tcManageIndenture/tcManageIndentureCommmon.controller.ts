import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import {TipSharedService} from "src/sm_client/app/sharedTools/tipSharedService.service";
import {UIRouter} from "@uirouter/core";

export class TcManageIndentureCommmonController extends BaseComponentController {
    domain: LogEventsDomain;
    uiRouter: UIRouter;

    constructor(name: string, logEventsDomain: LogEventsDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, logEventsDomain, tipSharedService);
        this.domain = logEventsDomain;
        this.uiRouter = tipSharedService.uiRouter;

        this.setAccess();
    }

    navToTab(url: string, reload?: boolean): void {
        if (reload) {
            this.uiRouter.stateService.go(url, {}, {reload:url});
        } else {
            this.uiRouter.stateService.go(url);
        }

    }

    isFieldReadOnly(): boolean {
        return this.domain.isViewOnly() ||
            (this.domain.newRecord == false &&
                (this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit ||
                    this.domain.currentSelectedRecord.RStatus == "I"
                )
            );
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
        return this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    moveToRelatedScreenOnGridClick(recordSn, moduleName) {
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
                // case "TI":
                //     recordSnList = this.nodeMap[nodeText].tiList;
                //     if (recordSnList.length > 0) {
                //         this.generateIpQueryDataAndMove(recordSnList);
                //     }
                //     break;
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
    generateNcQueryDataAndMove(ncList) {
        let params = {
            "queryType": "NC"
        };
        let cond = {
            "relation":   "AND",
            "conditions": [
                {
                    "columnValue":    115,
                    "operationValue": "10",
                    "criteriaValue":  [ ]
                },
            ]
        };
        cond.conditions[0].criteriaValue = ncList.map(elem => elem.ncnumber);
        params.conditions = JSON.stringify(cond);
        // this.$state.go('app.nonconformance.nclist', { "data": { "params": params } } );
        this.openInNewWindow('app.nonconformance.nclist', params);
    }

    generateRiQueryDataAndMove(riRecList) {
        let params = {
            "queryType": "RI"
        };
        let cond = {
            "relation":   "AND",
            "conditions": [
                {
                    "columnValue":    385,
                    "operationValue": "10",
                    "criteriaValue":  [ ]
                },
            ]
        };
        cond.conditions[0].criteriaValue = riRecList.map(elem => elem.receiverNumber);
        params.conditions = JSON.stringify(cond);
        // this.$state.go('app.receivinginspection.receivinginspectionlist', { "data": { "params": params } } );
        this.openInNewWindow('app.receivinginspection.receivinginspectionlist', params);
    }

    generateIpQueryDataAndMove(ipRecList) {
        let params = {
            "queryType": "IP"
        };
        let cond = {
            "relation":   "AND",
            "conditions": [
                {
                    "columnValue":    532,
                    "operationValue": "10",
                    "criteriaValue":  [ ]
                },
            ]
        };
        cond.conditions[0].criteriaValue = ipRecList.map(elem => elem.ipsn);
        params.conditions = JSON.stringify(cond);
        // this.$state.go('app.ipinspect.ipinspectlist', { "data": { "params": params } } );
        this.openInNewWindow('app.ipinspect.ipinspectlist', params);
    }

    openInNewWindow(state, query) {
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
