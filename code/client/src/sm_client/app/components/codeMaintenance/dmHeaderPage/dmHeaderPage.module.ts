import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DmHeaderPage } from "./dmHeaderPage.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { DmHeaderPageState } from ...;
import { DmHeaderPageBodyModule } from "./dmHeaderPageBody/dmHeaderPageBody.module";
import { DmHeaderPageGeneralModule } from "./dmHeaderPageGeneral/dmHeaderPageGeneral.module";
import { DmHeaderPageListModule } from "./dmHeaderPageList/dmHeaderPageList.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    DmHeaderPageBodyModule,
    DmHeaderPageGeneralModule,
    DmHeaderPageListModule
  ],
  declarations: [ DmHeaderPage ],
  
})
class DmHeaderPageModule { }

export { DmHeaderPageModule };