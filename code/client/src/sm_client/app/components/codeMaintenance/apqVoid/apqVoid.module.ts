import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { ApqVoidQueryModule } from './apqVoidQuery/apqVoidQuery.module';
import { ApqVoidListModule } from './apqVoidList/apqVoidList.module';
import { ApqVoidFormModule } from './apqVoidForm/apqVoidForm.module';
import { ApqVoid }  from './apqVoid.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { apqVoidState } from ...;
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        ApqVoidQueryModule,ApqVoidListModule,
    ApqVoidFormModule
  ],
  declarations: [ ApqVoid ],
  
})
class ApqVoidModule { }

export { ApqVoidModule };
