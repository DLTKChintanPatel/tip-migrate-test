import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TmPersonnelClassQueryModule } from './tmPersonnelClassQuery/tmPersonnelClassQuery.module';
import { TmPersonnelClassListModule } from './tmPersonnelClassList/tmPersonnelClassList.module';
import { TmPersonnelClassFormViewModule } from './tmPersonnelClassFormView/tmPersonnelClassFormView.module';
import { TmPersonnelClassComponent }  from './tmPersonnelClass.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { tmPersonnelClassState } from ...;
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TmPersonnelClassQueryModule,
    TmPersonnelClassListModule,
    TmPersonnelClassFormViewModule
  ],
  declarations: [ TmPersonnelClassComponent ],
  
})
class TmPersonnelClassModule { }

export { TmPersonnelClassModule };
