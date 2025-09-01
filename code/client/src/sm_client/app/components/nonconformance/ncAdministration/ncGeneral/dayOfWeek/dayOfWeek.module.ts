import { CommonModule } from '@angular/common';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core'; 

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./dayOfWeek').then(m => m., )
  }
]),
        DayOfWeek
    ],
})

export class DayOfWeekModule { };