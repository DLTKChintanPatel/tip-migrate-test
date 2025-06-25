import { BrowserModule } from "@angular/platform-browser";
import { TipTrimSpaceModule } from "src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module";
import {
    APP_INITIALIZER,
    CUSTOM_ELEMENTS_SCHEMA,
    Injector,
    NgModule,
} from "@angular/core";
import { FormsModule } from "@angular/forms";
// import {UIRouterUpgradeModule} from '@uirouter/angular-hybrid';
// import {UpgradeModule} from '@angular/upgrade/static';
import { ComponentModule } from "./components/components.module";
import { CommonModule } from "@angular/common";
import {
    provideHttpClient,
    withInterceptorsFromDi,
} from "@angular/common/http";
import { httpInterceptorProviders } from "./common/dataservice/http-interceptor-providers";
import { ModalModule } from "ngx-bootstrap/modal";
import { MessageDialogBoxModule } from "./components/messageDialogBox/messageDialogBox.module";
import { AssetTypeStockRoomSelectModule } from "./components/common/findFormAngular/assetTypeStockRoomSelect/assetTypeStockRoomSelect.module";
import { TipSfeClockModule } from "./components/common/tipSfeClockAngular/tipSfeClock.module";
import { DxHtmlEditorModule, DxLoadPanelModule } from "devextreme-angular";
import { TipTreeListModule } from "./components/tipBasicComponents/tip-tree-list/tip-tree-list.module";
import { TipAttachmentBarModule } from "./components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import AppComponent from "./app.component";
import { setTheme } from "ngx-bootstrap/utils";
import { OperationFindFormModule } from "./components/common/findFormAngular/operationFindForm/operationFindForm.module";
import { TipDownloadFileModule } from "./components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipSfeMultiOpClockModule } from "./components/common/tipSfeMultiOpClock/tipSfeMultiOpClock.module";
import { TipMenuItemComponentsModule } from "./common/html/TipMenuItemComponents.module";
import { NgMultiSelectDropDownModule } from "ng-multiselect-dropdown";
import { RestService } from "./common/dataservice/restService.service";
import { environment } from "../../environments/environment";
import { AngularDataService } from "./common/dataservice/angularDataService.service";
import { firstValueFrom } from "./utils/observableUtils";
import { map } from "rxjs/operators";
import { UserService } from "./common/user/user.service";
import { AppStateModule } from "./app-state/app-state.module";
import { UIRouterModule } from "@uirouter/angular";
import { appState } from "./app-state/app.state";
import { GtNotificationTemplateModule } from "./components/gageAndTool/common/gtNotificationTemplate/gtNotificationTemplate.module";
import { createCustomElement } from "@angular/elements";
import { SpecInstWithDataSegmentsComponent } from "./components/tipCommonComponents/specInstWithDataSegments/specInstWithDataSegments.component";
import { MotdPopUpModule } from "./components/accessControl/acAdministration/acGeneral/motd/motdPopUp/motdPopUp.module";
import { ANGULAR_DATA_SERVICE } from "../injection-tokens";

@NgModule({
    bootstrap: [AppComponent],
    declarations: [AppComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    imports: [
        BrowserModule,
        // UpgradeModule,
        // UIRouterUpgradeModule,
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        ComponentModule,
        MessageDialogBoxModule,
        AssetTypeStockRoomSelectModule,
        TipSfeClockModule,
        TipSfeMultiOpClockModule,
        TipTreeListModule,
        TipAttachmentBarModule,
        OperationFindFormModule,
        TipDownloadFileModule,
        DxLoadPanelModule,
        DxHtmlEditorModule,
        TipMenuItemComponentsModule,
        AppStateModule,
        GtNotificationTemplateModule,
        MotdPopUpModule,
        ModalModule.forRoot(),
        UIRouterModule.forRoot({
            states: [appState],
            useHash: true,
        }),
    ],
    providers: [
        httpInterceptorProviders,
        {
            provide: APP_INITIALIZER,
            useFactory: initializeApp,
            deps: [RestService, AngularDataService, UserService],
            multi: true,
        },
		{ 
			provide: ANGULAR_DATA_SERVICE, useClass: AngularDataService 
		},
        provideHttpClient(withInterceptorsFromDi()),
    ],
})
export class AppNgModule {
    constructor(private injector: Injector) {
        const specInstWithDsComponent = createCustomElement(
            SpecInstWithDataSegmentsComponent,
            { injector: this.injector }
        );
        if (!customElements.get("spec-inst-with-ds-element")) {
            customElements.define(
                "spec-inst-with-ds-element",
                specInstWithDsComponent
            );
        }
    }

    // constructor(private upgrade: UpgradeModule) {
    //   setTheme("bs3");
    // }

    // public ngDoBootstrap() {
    //     this.upgrade.bootstrap(document.body, ['app'], {strictDi: false});
    // }
}

export function initializeApp(
    restService: RestService,
    angularDataService: AngularDataService,
    userService: UserService
) {
    return () => {
        restService.setBaseUrl(
            environment.production ? "" : "http://localhost:8080"
        );
        restService.setApiPath(
            environment.production ? "./../../TipQAWeb/" : "/TipQAWeb/"
        );

        // Test temp work around
        let url = new URL(window.location.href);
        if (url.href.includes("app/unauthorizeddocumentviewer")) {
            angularDataService.setUser(null);
            return;
        }
        console.log("url: ", url.href);
        let userLoginReq = {};
        if (url.search !== "") {
            let bu = url.searchParams.get("businessUnit");
            if (bu !== "") {
                userLoginReq = {
                    businessUnit: bu,
                };
            }
        }
        return firstValueFrom(
            angularDataService
                .getUserFromServerWhenChangeBusinessUnit(userLoginReq)
                .pipe(map((response) => response.body))
        ).then((data) => {
            console.log("User Data: ", data);
            window.localStorage.setItem("loginId", data.loginId);
            // $log.info("isSamlUser :", data.samlUser);
            if (data.samlUser === true) {
                window.localStorage.setItem("ssoapproverlogin", "true");
                angularDataService.loginSuccess(
                    data.loginId,
                    data.businessUnit
                );
            } else {
                window.localStorage.removeItem("ssoapproverlogin");
                window.localStorage.removeItem("moduleSn");
                window.localStorage.removeItem("ncType");
                window.localStorage.removeItem("businessUnit");
                window.localStorage.removeItem("groupId");
                window.localStorage.removeItem("responsibleForAppr");
                window.localStorage.removeItem("ncApprPk");
                window.localStorage.removeItem("asmntOrder");
                window.localStorage.removeItem("revision");
                window.localStorage.removeItem("markNoNaAppr");
                window.localStorage.removeItem("apprGroup");
                window.localStorage.removeItem("dmApprPk");
                window.localStorage.removeItem("docRev");
                window.localStorage.removeItem("approvedBy");
                window.localStorage.removeItem("presp");
                window.localStorage.removeItem("asmntOrder");
                window.localStorage.removeItem("approvalStatus");
                window.localStorage.removeItem("isNew");
                window.localStorage.removeItem("groupId");
                window.localStorage.removeItem("caType");
                window.localStorage.removeItem("caWhoResp");
                window.localStorage.removeItem("caApprPk");
                window.localStorage.removeItem("isInsert");
                window.localStorage.removeItem("chsn");
                window.localStorage.removeItem("chType");
                window.localStorage.removeItem("chWhoResp");
                window.localStorage.removeItem("chApprPk");
                window.localStorage.removeItem("password");
                window.localStorage.removeItem("newpassword");
                window.localStorage.removeItem("confirmpassword");
                window.localStorage.removeItem("chgPwNextLogin");
                window.localStorage.removeItem("loginIdToChangePassword");
                window.localStorage.removeItem("loginIdModify");
                window.localStorage.removeItem("ncNumber");
                window.localStorage.removeItem("siteCode");
                window.localStorage.removeItem("supplierNumber");
                window.localStorage.removeItem("securityGroups");
                window.localStorage.removeItem("modLinkFrom");
                window.localStorage.removeItem("modLinkPk");
                window.localStorage.removeItem("supervisorLoginId");
                window.localStorage.removeItem("validateSuperviseOverride");
                window.localStorage.removeItem(
                    "overConsumptionAuthorizationFromTransactionModal"
                );
                window.localStorage.removeItem("overConsumptionWarningDetail");
                window.localStorage.removeItem("whoApproved");
                window.localStorage.removeItem(
                    "inventoryItemNumberSfeMatAlloc"
                );
            }
            // userService.validateUser(data).then(user => {
            //   angularDataService.initLanguate();
            // })
            return userService.validateUser(data);
        });
    };
}
