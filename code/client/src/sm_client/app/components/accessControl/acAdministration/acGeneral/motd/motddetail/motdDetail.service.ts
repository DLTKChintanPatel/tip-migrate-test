import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";

@Injectable({
    providedIn: 'root',
})

export class MotdDetailService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateMotd(params) {
        return this.angularDataService.saveOrUpdateMotd(params).pipe(
            map(response => response.body)
        );
    }

    getMotdLastRead(params) {
        return this.angularDataService.getMotdLastRead(params).pipe(
            map(response => response.body)
        );
    }

    getMemoText ( request ) {
        return this.angularDataService.getMemo( request ).pipe(
            map(response => response.body)
        );
    }

    getAllGtPwadminList( request ) {
        return this.angularDataService.getAllGtPwadminList(request).pipe(
            map(response => response.body)
        );
    }

    checkModSpecificMotdByModule(loginId, businessUnit, module, securityGroupList) {
        let params = {
            loginId, businessUnit, securityGroupList
        };
        let pwAdminPromise: Promise<any> = Promise.resolve({
            "data": {
                "pwAdmin": {
                    "modSpecificMotd": "T"
                }
            }
        });
        let pwAdminPropertyName = "pwAdmin";
        switch (module) {
            case "AM":
                pwAdminPromise = firstValueFrom(this.angularDataService.getAMPwadmin()
                .pipe(map(response => response.body)))
                pwAdminPropertyName = "pwadmin";
                break;
            case "CH":
                pwAdminPromise = firstValueFrom(this.angularDataService.getChPwAdmin(params)
                .pipe(map(response => response.body)))
                pwAdminPropertyName = "chPwadmin";
                break;
            case "CA":
                pwAdminPromise = firstValueFrom(this.angularDataService.getCaPwAdmin(params)
                .pipe(map(response => response.body)))
                pwAdminPropertyName = "caPwadmin";
                break;
            case "DM":
                pwAdminPromise = firstValueFrom(this.angularDataService.getDmPwAdmin(params)
                .pipe(map(response => response.body)))
                pwAdminPropertyName = "dmPwadmin";
                break;
            case "IP":
                pwAdminPromise = firstValueFrom(this.angularDataService.getIPPwAdmin()
                .pipe(map(response => response.body)))
                pwAdminPropertyName = "ipPwadmin";
                break;
            case "NC":
                pwAdminPromise = firstValueFrom(this.angularDataService.getNcPwAdmin(params)
                .pipe(map(response => response.body)))
                pwAdminPropertyName = "ncPwAdmin";
                break;
            case "RI":
                pwAdminPromise = firstValueFrom(this.angularDataService.getRiPwAdmin(params)
                .pipe(map(response => response.body)))
                pwAdminPropertyName = "riPwadmin";
                break;
            case "SN":
                pwAdminPromise = firstValueFrom(this.angularDataService.getSnPwAdmin(params)
                .pipe(map(response => response.body)))
                pwAdminPropertyName = "snPwadmin";
                break;
            case "SFE":
                pwAdminPromise = firstValueFrom(this.angularDataService.getSFEPwAdmin(params)
                .pipe(map(response => response.body)))
                pwAdminPropertyName = "sfePwAdmin";
                break;
            case "SPC":
                pwAdminPromise = firstValueFrom(this.angularDataService.getSpcPwAdmin(params)
                .pipe(map(response => response.body)))
                pwAdminPropertyName = "spcPwadmin";
                break;
            case "SR":
                pwAdminPromise = firstValueFrom(this.angularDataService.getSrPwAdmin(params)
                .pipe(map(response => response.body)))
                pwAdminPropertyName = "srPwadmin";
                break;
            case "TM":
                pwAdminPromise = firstValueFrom(this.angularDataService.getTmPwadmin(params)
                .pipe(map(response => response.body)))
                pwAdminPropertyName = "tmPwadmin";
                break;
            case "APQ":
                pwAdminPromise = firstValueFrom(this.angularDataService.getApqPwAdmin(params)
                .pipe(map(response => response.body)))
                pwAdminPropertyName = "apqPwadmin";
                break;
            case "RSK":
                pwAdminPromise = firstValueFrom(this.angularDataService.getRskPwAdmin(params)
                .pipe(map(response => response.body)))
                pwAdminPropertyName = "rskPwadmin";
                break;
                case "GT":

                    pwAdminPromise = firstValueFrom(this.angularDataService.getAllGtPwadminList(params)
                    .pipe(map(response => response.body))).then(result => {
                        // let x = "modSpecificMotd": result.gtMotdEnabled ? "T" : "F"
                            // "modSpecificMotd": result.gtMotdEnabled ? "T" : "F" //isGtMotdEnabled?
                        return  {"pwAdmin": {"modSpecificMotd": result.gtMotdEnabled ? "T" : "F"}};
                    });
                    pwAdminPropertyName = "pwadmin";
                    break;
                default:
                    break;
        }
        return pwAdminPromise
            .then(data => ({
                ...data,
                "modSpecificMotd": data[pwAdminPropertyName].modSpecificMotd == "T",
            }));
    }

}
