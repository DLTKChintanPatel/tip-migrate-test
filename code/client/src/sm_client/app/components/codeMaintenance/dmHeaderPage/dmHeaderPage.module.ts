import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DmHeaderPage } from "./dmHeaderPage.component";
import { DmHeaderPageState } from "./dmHeaderPage.state";
import { DmHeaderPageBodyModule } from "./dmHeaderPageBody/dmHeaderPageBody.module";
import { DmHeaderPageGeneralModule } from "./dmHeaderPageGeneral/dmHeaderPageGeneral.module";
import { DmHeaderPageListModule } from "./dmHeaderPageList/dmHeaderPageList.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        DmHeaderPageState
      ]
    }),
    DmHeaderPageBodyModule,
    DmHeaderPageGeneralModule,
    DmHeaderPageListModule
  ],
  declarations: [ DmHeaderPage ],
  entryComponents: []
})
class DmHeaderPageModule { }

export { DmHeaderPageModule };