import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TmPersonnelType } from "./tmPersonnelType.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import { TmPersonnelTypeState} from './tmPersonnelType.state';
import { TmPersonnelTypeFormViewModule } from "./tmPersonnelTypeFormView/tmPersonnelType.module";
import { TmPersonnelTypeQueryModule } from "./tmPersonnelTypeQuery/tmPersonnelTypeQuery.module";
import { TmPersonnelTypeListModule } from "./tmPersonnelTypeList/tmPersonnelList.module";


@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TmPersonnelTypeFormViewModule,
    TmPersonnelTypeListModule,
    TmPersonnelTypeQueryModule

  ],
  declarations: [ TmPersonnelType ],
  
})
class TmPersonnelTypeModule { }

export { TmPersonnelTypeModule };