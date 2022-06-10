import { FormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';
import { UIRouterModule } from '@uirouter/angular';
import { factoryCodeFormViewState } from './factoryCodeFormView.state';
import { FactoryCodeFormView } from './factoryCodeFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        FormsModule,
        TipAttributeDirectivesModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                factoryCodeFormViewState
            ]
        }),
    ],
    declarations: [FactoryCodeFormView]
})

class FactoryCodeFormViewModule { }

export { FactoryCodeFormViewModule }; 