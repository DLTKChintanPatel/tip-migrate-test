import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { TestInspectComponent } from "./testInspect.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { testInspectState } from ...;
import { TestInspectCreateModule } from "./testInspectCreate/testInspectCreate.module";
import { TestInspectionNcCreateModule } from "./testInspectNcCreate/testInspectNcCreate.module";

@NgModule({
    imports: [
      BrowserModule,
      CommonModule,
      FormsModule,
      TestInspectCreateModule,
      TestInspectionNcCreateModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ TestInspectComponent ],
    
  })
  export class TestInspectModule { }
