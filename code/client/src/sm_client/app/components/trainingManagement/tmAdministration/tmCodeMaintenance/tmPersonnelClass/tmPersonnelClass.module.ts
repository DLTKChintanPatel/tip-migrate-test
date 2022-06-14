import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { TmPersonnelClassQueryModule } from './tmPersonnelClassQuery/tmPersonnelClassQuery.module';
import { TmPersonnelClassListModule } from './tmPersonnelClassList/tmPersonnelClassList.module';
import { TmPersonnelClassFormViewModule } from './tmPersonnelClassFormView/tmPersonnelClassFormView.module';
import { TmPersonnelClass }  from './tmPersonnelClass.component';
import { tmPersonnelClassState } from './tmPersonnelClass.state';
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        tmPersonnelClassState
      ]
    }),
    TmPersonnelClassQueryModule,
    TmPersonnelClassListModule,
    TmPersonnelClassFormViewModule
  ],
  declarations: [ TmPersonnelClass ],
  entryComponents: []
})
class TmPersonnelClassModule { }

export { TmPersonnelClassModule };
