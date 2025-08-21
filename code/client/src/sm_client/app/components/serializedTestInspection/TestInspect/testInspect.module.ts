import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { TestInspectComponent } from "./testInspect.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TestInspectCreateModule } from "./testInspectCreate/testInspectCreate.module";
// import { TestInspectionNcCreateModule } from './testInspect.component';

@NgModule({
    imports: [
      BrowserModule,
      CommonModule,
      FormsModule,
      TestInspectCreateModule,
      // TestInspectionNcCreateModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ TestInspectComponent ],
    
  })
  export class TestInspectModule {}
