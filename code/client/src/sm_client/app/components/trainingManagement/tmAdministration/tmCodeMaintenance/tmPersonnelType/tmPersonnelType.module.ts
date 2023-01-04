import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { TmPersonnelType } from "./tmPersonnelType.component";
import { TmPersonnelTypeState} from './tmPersonnelType.state';
import { TmPersonnelTypeFormViewModule } from "./tmPersonnelTypeFormView/tmPersonnelType.module";
import { TmPersonnelTypeQueryModule } from "./tmPersonnelTypeQuery/tmPersonnelTypeQuery.module";
import { TmPersonnelTypeListModule } from "./tmPersonnelTypeList/tmPersonnelList.module";


@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        TmPersonnelTypeState
      ]
    }),
    TmPersonnelTypeFormViewModule,
    TmPersonnelTypeListModule,
    TmPersonnelTypeQueryModule

  ],
  declarations: [ TmPersonnelType ],
  entryComponents: []
})
class TmPersonnelTypeModule { }

export { TmPersonnelTypeModule };