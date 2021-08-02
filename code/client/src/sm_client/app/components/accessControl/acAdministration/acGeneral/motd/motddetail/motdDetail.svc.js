// LINT_TAG EF805C49A57501BD7E3C867DE15F77BD57A8D8A8AFE79B989BFE68B1AB017377
'use strict';

import { result } from "lodash";

class MotdDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateMotd(params) {
        return this.dataService.saveOrUpdateMotd(params).then(result => result.data);
    }

    getMotdLastRead(params) {
        return this.dataService.getMotdLastRead(params).then(result => result.data);
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    getAllGtPwadminList( request ) {
        return this.dataService.getAllGtPwadminList(request).then(result => result.data);
    }

    checkModSpecificMotdByModule(loginId, businessUnit, module, securityGroupList) {
        let params = {
            loginId, businessUnit, securityGroupList
        };
        let pwAdminPromise = Promise.resolve({
            "data": {
                "pwAdmin": {
                    "modSpecificMotd": "T"
                }
            }
        });
        let pwAdminPropertyName = "pwAdmin";
        switch (module) {
            case "AM":
                pwAdminPromise = this.dataService.getAMPwadmin(params);
                pwAdminPropertyName = "pwadmin";
                break;
            case "CH":
                pwAdminPromise = this.dataService.getChPwAdmin(params);
                pwAdminPropertyName = "chPwadmin";
                break;
            case "CA":
                pwAdminPromise = this.dataService.getCaPwAdmin(params);
                pwAdminPropertyName = "caPwadmin";
                break;
            case "DM":
                pwAdminPromise = this.dataService.getDmPwAdmin(params);
                pwAdminPropertyName = "dmPwadmin";
                break;
            case "IP":
                pwAdminPromise = this.dataService.getIPPwAdmin(params);
                pwAdminPropertyName = "ipPwadmin";
                break;
            case "NC":
                pwAdminPromise = this.dataService.getNcPwAdmin(params);
                pwAdminPropertyName = "ncPwAdmin";
                break;
            case "RI":
                pwAdminPromise = this.dataService.getRiPwAdmin(params);
                pwAdminPropertyName = "riPwadmin";
                break;
            case "SN":
                pwAdminPromise = this.dataService.getSnPwAdmin(params);
                pwAdminPropertyName = "snPwadmin";
                break;
            case "SFE":
                pwAdminPromise = this.dataService.getSFEPwAdmin(params);
                pwAdminPropertyName = "sfePwAdmin";
                break;
            case "SPC":
                pwAdminPromise = this.dataService.getSpcPwAdmin(params);
                pwAdminPropertyName = "spcPwadmin";
                break;
            case "SR":
                pwAdminPromise = this.dataService.getSrPwAdmin(params);
                pwAdminPropertyName = "srPwadmin";
                break;
            case "TM":
                pwAdminPromise = this.dataService.getTmPwadmin(params);
                pwAdminPropertyName = "tmPwadmin";
                break;
            case "APQ":
                pwAdminPromise = this.dataService.getApqPwAdmin(params);
                pwAdminPropertyName = "apqPwadmin";
                break;
            case "RSK":
                pwAdminPromise = this.dataService.getRskPwAdmin(params);
                pwAdminPropertyName = "rskPwadmin";
                break;
            case "GT":
                pwAdminPromise = this.dataService.getAllGtPwadminList(params).then(result => {
                    result.data.pwadmin = {
                        "modSpecificMotd": result.data.gtMotdEnabled ? "T" : "F"
                    };
                    return result;
                });
                pwAdminPropertyName = "pwadmin";
                break;
            case "RSK":
                pwAdminPromise = this.dataService.getRskPwAdmin(params);
                pwAdminPropertyName = "rskPwadmin";
                break;
            default:
                break;
        }
        return pwAdminPromise
            .then(result => result.data)
            .then(data => ({
                ...data,
                "modSpecificMotd": data[pwAdminPropertyName].modSpecificMotd == "T",
            }));
    }

    getToolTypeToStockRoom(request) {
        return this.dataService.getToolTypeToStockRoom(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new MotdDetailService( dataService );
    }
}

MotdDetailService.factory.$inject = [ 'dataService' ];
export default MotdDetailService;
