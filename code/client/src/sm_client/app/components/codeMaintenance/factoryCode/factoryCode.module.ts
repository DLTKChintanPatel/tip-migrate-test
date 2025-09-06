import { CommonModule } from '@angular/common';
// MIGRATION: UI-Router disabled during Angular Router migration
// 
import { NgModule } from '@angular/core';
import { RouterModule } from "@angular/router";

import { FactorycodequeryModule } from './factoryCodeQuery/factoryCodeQuery.module';
import { FactoryCodeFormViewModule } from './factoryCodeFormView/factoryCodeFormView.module';
import { FactorycodelistModule } from './factoryCodeList/factoryCodeList.module';
import { FactoryCode } from './factoryCode.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        FactorycodequeryModule,
        FactoryCodeFormViewModule,
        FactorycodelistModule,
        FactoryCode
    ],
})

class FactoryCodeModule { }

export { FactoryCodeModule };