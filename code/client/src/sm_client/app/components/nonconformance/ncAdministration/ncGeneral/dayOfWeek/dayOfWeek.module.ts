import { CommonModule } from '@angular/common';
import { UIRouterModule } from '@uirouter/angular';
import { NgModule } from '@angular/core'; 

import { DayOfWeek } from './dayOfWeek.component';
import { dayOfWeekState } from './dayOfWeek.state';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                dayOfWeekState
            ]
        }),
    ],
    declarations: [DayOfWeek],
    entryComponents: [],
})

export class DayOfWeekModule { };