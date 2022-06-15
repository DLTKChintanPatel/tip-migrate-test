import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ApqVoidQueryModule } from './apqVoidQueryMigration/apqVoidQuery.module';
import { ApqVoidListModule } from './apqVoidListMigration/apqVoidList.module';
import { ApqVoidFormModule } from './apqVoidFormMigration/apqVoidForm.module';
import { ApqVoid }  from './apqVoid.component';
import { apqVoidState } from './apqVoid.state';
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        apqVoidState
      ]
    }),
    ApqVoidQueryModule,
    ApqVoidListModule,
    ApqVoidFormModule
  ],
  declarations: [ ApqVoid ],
  entryComponents: []
})
class ApqVoidModule { }

export { ApqVoidModule };
