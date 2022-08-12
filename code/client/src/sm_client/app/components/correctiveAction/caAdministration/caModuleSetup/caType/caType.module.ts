import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { caTypeState } from "./caType.state";
import { CaType } from "./caType.component";
import { CaTypeListModule } from "./caTypeList/caTypeList.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        caTypeState
      ]
    }),
    CaTypeListModule,
  ],
  declarations: [ CaType ],
  entryComponents: []
})
class CaTypeModule { }

export { CaTypeModule };
