import { CommonModule } from '@angular/common';
// MIGRATION: UI-Router disabled during Angular Router migration
// import { } from "@uirouter/angular";
import { NgModule } from '@angular/core';
import { RouterModule } from "@angular/router";

import { FactoryCodeQueryModule } from './factoryCodeQuery/factoryCodeQuery.module';
import { FactoryCodeFormViewModule } from './factoryCodeFormView/factoryCodeFormView.module';
import { FactoryCodeListModule } from './factoryCodeList/factoryCodeList.module';
import { FactoryCode } from './factoryCode.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { factoryCodeState } from ...;

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        FactoryCodeQueryModule,
        FactoryCodeFormViewModule,
        FactoryCodeListModule
    ],
    declarations: [FactoryCode],
    
})

class FactoryCodeModule { }

export { FactoryCodeModule };