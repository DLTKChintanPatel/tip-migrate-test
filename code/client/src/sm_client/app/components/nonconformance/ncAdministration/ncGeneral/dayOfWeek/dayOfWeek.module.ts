import { CommonModule } from '@angular/common';
// MIGRATION: UI-Router import disabled during Angular Router migration
// import { UIRouterModule } from '@uirouter/angular';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core'; 

import { DayOfWeek } from './dayOfWeek.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { dayOfWeekState } from ...;
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])    ],
    declarations: [DayOfWeek],
    
})

export class DayOfWeekModule { };