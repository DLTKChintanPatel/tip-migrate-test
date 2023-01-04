import { CommonModule } from '@angular/common';
import { UIRouterModule } from '@uirouter/angular';
import { NgModule } from '@angular/core';

import { FactoryCodeQueryModule } from './factoryCodeQuery/factoryCodeQuery.module';
import { FactoryCodeFormViewModule } from './factoryCodeFormView/factoryCodeFormView.module';
import { FactoryCodeListModule } from './factoryCodeList/factoryCodeList.module';
import { FactoryCode } from './factoryCode.component';
import { factoryCodeState } from './factoryCode.state';

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                factoryCodeState
            ]
        }),
        FactoryCodeQueryModule,
        FactoryCodeFormViewModule,
        FactoryCodeListModule
    ],
    declarations: [FactoryCode],
    entryComponents: [],
})

class FactoryCodeModule { }

export { FactoryCodeModule };