import {BrowserModule} from '@angular/platform-browser';
import {APP_INITIALIZER, NgModule} from '@angular/core';
import { FormsModule } from "@angular/forms";
// import {UIRouterUpgradeModule} from '@uirouter/angular-hybrid';
// import {UpgradeModule} from '@angular/upgrade/static';
import { ComponentModule } from './components/components.module';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { httpInterceptorProviders} from './common/dataservice/http-interceptor-providers'
import { ModalModule } from 'ngx-bootstrap/modal';
import { MessageDialogBoxModule } from './components/messageDialogBox/messageDialogBox.module';
import { AssetTypeStockRoomSelectModule } from './components/common/findFormAngular/assetTypeStockRoomSelect/assetTypeStockRoomSelect.module';
import { TipSfeClockModule } from './components/common/tipSfeClockAngular/tipSfeClock.module';
import { DxHtmlEditorModule, DxLoadPanelModule } from 'devextreme-angular';
import { TipTreeListModule } from './components/tipBasicComponents/tip-tree-list/tip-tree-list.module';
import { TipAttachmentBarModule } from './components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import AppComponent from './app.component';
import { setTheme } from 'ngx-bootstrap/utils';
import { OperationFindFormModule } from './components/common/findFormAngular/operationFindForm/operationFindForm.module';
import { TipDownloadFileModule } from './components/tipBasicComponents/tip-download-file/tip-download-file.module';
import { UIRouterModule } from '@uirouter/angular';
import { appState } from './app.state';
import { TipSfeMultiOpClockModule } from './components/common/tipSfeMultiOpClock/tipSfeMultiOpClock.module';
import { TipMenuItemComponentsModule } from './common/html/TipMenuItemComponents.module';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { RestService } from './common/dataservice/restService.service';
import { environment } from '../../environments/environment';

@NgModule({
  imports: [
    BrowserModule,
    HttpClientModule,
    // UpgradeModule,
    // UIRouterUpgradeModule,
    CommonModule,
    FormsModule,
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
    ModalModule.forRoot(),
    UIRouterModule.forRoot({ states: [ appState ]}),
  ],
  providers: [
    httpInterceptorProviders,
    {
      provide: APP_INITIALIZER,
      useFactory: initializeApp,
      deps: [RestService],
      multi: true,
    },
  ],
  bootstrap: [AppComponent],
  declarations: [AppComponent]
})

export class AppNgModule {

    // constructor(private upgrade: UpgradeModule) {
    //   setTheme("bs3");
    // }

    // public ngDoBootstrap() {
    //     this.upgrade.bootstrap(document.body, ['app'], {strictDi: false});
    // }
}

export function initializeApp(restService: RestService) {
  return () => {
    restService.setBaseUrl(environment.production ? '' : 'http://localhost:8080');
    restService.setApiPath(environment.production ? './../../TipQAWeb/': '/TipQAWeb/');
  }
}
