import { ApplicationConfig, APP_INITIALIZER, CUSTOM_ELEMENTS_SCHEMA, importProvidersFrom, Injector } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { provideRouter, withComponentInputBinding, withPreloading, NoPreloading, withHashLocation, withRouterConfig, RouteReuseStrategy } from '@angular/router';
import { CustomReuseStrategy } from './services/custom-reuse-strategy';
import { httpInterceptorProviders } from './common/dataservice/http-interceptor-providers';
import { RestService } from './common/dataservice/restService.service';
import { AngularDataService } from './common/dataservice/angularDataService.service';
import { UserService } from './common/user/user.service';
import { environment } from '../../environments/environment';
import { firstValueFrom } from './utils/observableUtils';
import { map } from 'rxjs/operators';
import { ModalModule } from 'ngx-bootstrap/modal';
import { setTheme } from 'ngx-bootstrap/utils';
import { TipTrimSpaceModule } from './common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { ComponentModule } from './components/components.module';
import { MessageDialogBoxModule } from './components/messageDialogBox/messageDialogBox.module';
import { AssetTypeStockRoomSelectModule } from './components/common/findFormAngular/assetTypeStockRoomSelect/assetTypeStockRoomSelect.module';
import { TipSfeClockModule } from './components/common/tipSfeClockAngular/tipSfeClock.module';
import { TipTreeListModule } from './components/tipBasicComponents/tip-tree-list/tip-tree-list.module';
import { TipAttachmentBarModule } from './components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { OperationFindFormModule } from './components/common/findFormAngular/operationFindForm/operationFindForm.module';
import { TipDownloadFileModule } from './components/tipBasicComponents/tip-download-file/tip-download-file.module';
import { TipSfeMultiOpClockModule } from './components/common/tipSfeMultiOpClock/tipSfeMultiOpClock.module';
import { TipMenuItemComponentsModule } from './common/html/TipMenuItemComponents.module';
import { AppStateModule } from './app-state/app-state.module';
import { routes } from './app.routes';
import { GtNotificationTemplateModule } from './components/gageAndTool/common/gtNotificationTemplate/gtNotificationTemplate.module';
import { DxLoadPanelModule } from 'devextreme-angular';
import { createCustomElement } from '@angular/elements';
import { SpecInstWithDataSegmentsComponent } from './components/tipCommonComponents/specInstWithDataSegments/specInstWithDataSegments.component';
// Commented out unused module imports that were causing build errors
// import { MotdPopUpModule } from './components/accessControl/acAdministration/acGeneral/motd/motdPopUp/motdPopUp.module';
// import { DelaAssistantModule } from './components/common/delaAssistant/delaAssistant.module';
// import { AnotherModule } from './components/anotherModule/another.module';

export function initializeApp(restService: RestService, angularDataService: AngularDataService, userService: UserService) {
  return () => {
    restService.setBaseUrl(environment.production ? '' : 'http://localhost:8080');
    restService.setApiPath(environment.production ? './../../TipQAWeb/': '/TipQAWeb/');

    let url = new URL(window.location.href);
    if (url.href.includes("app/unauthorizeddocumentviewer")) {
        angularDataService.setUser(null);
        return;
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
            window.localStorage.removeItem('whoApproved');
            window.localStorage.removeItem('inventoryItemNumberSfeMatAlloc');
        }
        return userService.validateUser(data);
    });
  }
}

export function setupCustomElements(injector: Injector) {
  return () => {
    const specInstWithDsComponent = createCustomElement(SpecInstWithDataSegmentsComponent, {injector: injector});
    if(!customElements.get("spec-inst-with-ds-element")) {
        customElements.define("spec-inst-with-ds-element", specInstWithDsComponent);
    }
    setTheme("bs5");
  };
}

export const appConfig: ApplicationConfig = {
  providers: [
    // Import providers from existing NgModules
    importProvidersFrom(
      BrowserModule,
      FormsModule,
      CommonModule,
      TipTrimSpaceModule,
      MessageDialogBoxModule,
      AssetTypeStockRoomSelectModule,
      TipSfeClockModule,
      TipSfeMultiOpClockModule,
      TipTreeListModule,
      TipAttachmentBarModule,
      OperationFindFormModule,
      TipDownloadFileModule,
      DxLoadPanelModule,
      TipMenuItemComponentsModule,
      AppStateModule,
      GtNotificationTemplateModule,
      ModalModule.forRoot()
    ),
    
    // Angular 20 Router with Component Input Binding and Hash Location
    provideRouter(routes,
      withComponentInputBinding(),
      withPreloading(NoPreloading), // Changed from PreloadAllModules - only load routes on demand
      withHashLocation(),
      withRouterConfig({
        onSameUrlNavigation: 'reload'
      })
    ),
    
    // HTTP configuration
    provideHttpClient(withInterceptorsFromDi()),
    
    // HTTP interceptors
    httpInterceptorProviders,
    
    // Custom Route Reuse Strategy for component reloading
    { provide: RouteReuseStrategy, useClass: CustomReuseStrategy },
    
    // App initialization
    {
      provide: APP_INITIALIZER,
      useFactory: initializeApp,
      deps: [RestService, AngularDataService, UserService],
      multi: true,
    },
    
    // Custom elements setup
    {
      provide: APP_INITIALIZER,
      useFactory: setupCustomElements,
      deps: [Injector],
      multi: true,
    }
  ]
};