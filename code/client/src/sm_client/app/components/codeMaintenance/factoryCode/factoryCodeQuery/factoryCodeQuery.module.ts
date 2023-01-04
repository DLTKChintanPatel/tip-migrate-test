import { NgModule } from '@angular/core';
import { UIRouterModule } from '@uirouter/angular';
import { factoryCodeQueryState } from './factoryCodeQuery.state';
import { FactoryCodeQuery } from './factoryCodeQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        FormsModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                factoryCodeQueryState
            ]
        }),
    ],
    declarations: [FactoryCodeQuery],
})

class FactoryCodeQueryModule { }

export { FactoryCodeQueryModule };