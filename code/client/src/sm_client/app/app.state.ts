import { map } from "rxjs/operators";
import AppComponent from "./app.component";
import { AngularDataService } from "./common/dataservice/angularDataService.service";
import { UserService } from "./common/user/user.service";
import $log from 'hlog';
import { firstValueFrom } from "./utils/observableUtils";

export const appState = {
    abstract: true,
    name: "app",
    url: "/app", // The personId parameter is defined as part of the URL
    component: AppComponent,
    resolve: [
      {
        token: "user",
        deps: [AngularDataService, UserService],
        resolveFn: (angularDataService: AngularDataService, userService: UserService) => {
            "use strict";

            let url = new URL(window.location.href);
            if (url.href.includes("app/unauthorizeddocumentviewer")) {
                angularDataService.setUser(null);
                return null;
            }
            console.log( "url: ", url.href );
            let userLoginReq = {};
            if (url.search !== "") {
                let bu = url.searchParams.get("businessUnit");
                if (bu !== "") {
                    userLoginReq = {
                        "businessUnit": bu
                    };
                }
            }
            return firstValueFrom(angularDataService.getUserFromServerWhenChangeBusinessUnit(userLoginReq).pipe(map(response => response.body))).then( data => {
                console.log( "User Data: ", data );
                window.localStorage.setItem('loginId', data.loginId);
                $log.info("isSamlUser :", data.samlUser);
                if (data.samlUser === true) {
                    window.localStorage.setItem('ssoapproverlogin', 'true');
                    angularDataService.loginSuccess(data.loginId, data.businessUnit);
                } else {
                    window.localStorage.removeItem('ssoapproverlogin');
                    window.localStorage.removeItem('moduleSn');
                    window.localStorage.removeItem('ncType');
                    window.localStorage.removeItem('businessUnit');
                    window.localStorage.removeItem('groupId');
                    window.localStorage.removeItem('responsibleForAppr');
                    window.localStorage.removeItem('ncApprPk');
                    window.localStorage.removeItem('asmntOrder');
                    window.localStorage.removeItem('revision');
                    window.localStorage.removeItem('markNoNaAppr');
                    window.localStorage.removeItem('apprGroup');
                    window.localStorage.removeItem('dmApprPk');
                    window.localStorage.removeItem('docRev');
                    window.localStorage.removeItem('approvedBy');
                    window.localStorage.removeItem('presp');
                    window.localStorage.removeItem('asmntOrder');
                    window.localStorage.removeItem('approvalStatus');
                    window.localStorage.removeItem('isNew');
                    window.localStorage.removeItem('groupId');
                    window.localStorage.removeItem('caType');
                    window.localStorage.removeItem('caWhoResp');
                    window.localStorage.removeItem('caApprPk');
                    window.localStorage.removeItem('isInsert');
                    window.localStorage.removeItem('chsn');
                    window.localStorage.removeItem('chType');
                    window.localStorage.removeItem('chWhoResp');
                    window.localStorage.removeItem('chApprPk');
                    window.localStorage.removeItem('password');
                    window.localStorage.removeItem('newpassword');
                    window.localStorage.removeItem('confirmpassword');
                    window.localStorage.removeItem('chgPwNextLogin');
                    window.localStorage.removeItem('loginIdToChangePassword');
                    window.localStorage.removeItem('loginIdModify');
                    window.localStorage.removeItem('ncNumber');
                    window.localStorage.removeItem('siteCode');
                    window.localStorage.removeItem('supplierNumber');
                    window.localStorage.removeItem('securityGroups');
                    window.localStorage.removeItem('modLinkFrom');
                    window.localStorage.removeItem('modLinkPk');
                    window.localStorage.removeItem('supervisorLoginId');
                    window.localStorage.removeItem('validateSuperviseOverride');
                    window.localStorage.removeItem('overConsumptionAuthorizationFromTransactionModal');
                    window.localStorage.removeItem('overConsumptionWarningDetail');
                    window.localStorage.removeItem('inventoryItemNumbersTransactionIn');
                    window.localStorage.removeItem('whoApproved');
                    window.localStorage.removeItem('inventoryItemNumbersTransactionOut');
                    window.localStorage.removeItem('inventoryItemNumberSfeMatAlloc');
                    window.localStorage.removeItem('inventoryItemNumberTcmMatAlloc');
                    window.localStorage.removeItem('inventoryOverrideTransactionInItemNumbers');
                    window.localStorage.removeItem('inventoryOverrideTcmMatAllocItemNumbers');
                }
                return userService.validateUser(data);
            });
        }
      }
    ]
  };