import { NgModule } from '@angular/core';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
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
		TipTrimSpaceModule,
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