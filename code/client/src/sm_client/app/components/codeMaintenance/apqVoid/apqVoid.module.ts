import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

import { ApqVoidQueryModule } from './apqVoidQuery/apqVoidQuery.module';
import { ApqVoidListModule } from './apqVoidList/apqVoidList.module';
import { ApqVoidFormModule } from './apqVoidForm/apqVoidForm.module';
import { ApqVoid }  from './apqVoid.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,

        ApqVoidQueryModule,ApqVoidListModule,
    ApqVoidFormModule
    ],
  declarations: [ ApqVoid ],
  
})
class ApqVoidModule { }

export { ApqVoidModule };
