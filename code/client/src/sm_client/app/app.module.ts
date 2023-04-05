import {BrowserModule} from '@angular/platform-browser';
import {NgModule} from '@angular/core';
import { FormsModule } from "@angular/forms";
import {UIRouterUpgradeModule} from '@uirouter/angular-hybrid';
import {UpgradeModule} from '@angular/upgrade/static';
import { ComponentModule } from './components/components.module';
import { commonAJSProviders, rootScopeProvider, sharedAJSProviders } from './common/ajs-upgraded-providers';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { httpInterceptorProviders} from './common/dataservice/http-interceptor-providers'
import { ModalModule } from 'ngx-bootstrap/modal';
import { MessageDialogBoxAngularModule } from './components/messageDialogBoxAngular/messageDialogBoxAngular.module';
import { AssetTypeStockRoomSelectModule } from './components/common/findFormAngular/assetTypeStockRoomSelect/assetTypeStockRoomSelect.module';
import { TipSfeClockModule } from './components/common/tipSfeClockAngular/tipSfeClock.module';
import { TipSfeMultiOpClockModule } from './components/common/tipSfeMultiOpClockAngular/tipSfeMultiOpClock.module';
import { DxHtmlEditorModule, DxLoadPanelModule } from 'devextreme-angular';
import { TipTreeListModule } from './components/tipBasicComponents/tip-tree-list/tip-tree-list.module';
import { TipAttachmentBarModule } from './components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import AppComponent from './app.component';
import { setTheme } from 'ngx-bootstrap/utils';
import { OperationFindFormModule } from './components/common/findFormAngular/operationFindForm/operationFindForm.module';
import { TipDownloadFileModule } from './components/tipBasicComponents/tip-download-file/tip-download-file.module';
import { UIRouterModule } from '@uirouter/angular';
import { appState } from './app.state';
import { TipMenuItemComponentsModule } from './common/html/TipMenuItemComponents.module';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';

@NgModule({
  imports: [
    BrowserModule,
    HttpClientModule,
    UpgradeModule,
    UIRouterUpgradeModule,
    CommonModule,
    FormsModule,
    NgMultiSelectDropDownModule,
    ComponentModule,
    MessageDialogBoxAngularModule,
    AssetTypeStockRoomSelectModule,
    TipSfeClockModule,
    TipSfeMultiOpClockModule,
    TipTreeListModule,
    TipAttachmentBarModule,
    OperationFindFormModule,
    TipDownloadFileModule,
    TipSfeMultiOpClockModule,
    DxLoadPanelModule,
    DxHtmlEditorModule,
    TipMenuItemComponentsModule,
    ModalModule.forRoot(),
    UIRouterModule.forRoot({ states: [ appState ]})
  ],
  providers: [
    rootScopeProvider, 
    ...commonAJSProviders,
    ...sharedAJSProviders,
    httpInterceptorProviders
  ],
  bootstrap: [AppComponent],
  declarations: [AppComponent]
})

export class AppNgModule {

    constructor(private upgrade: UpgradeModule) {
      setTheme("bs3");
    }

    public ngDoBootstrap() {
        this.upgrade.bootstrap(document.body, ['app'], {strictDi: false});
    }
}

