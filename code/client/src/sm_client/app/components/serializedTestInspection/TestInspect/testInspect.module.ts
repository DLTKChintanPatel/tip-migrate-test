import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { TestInspectComponent } from "./testInspect.component";
import { testInspectState } from "./testInspect.state";
import { TestInspectCreateModule } from "./testInspectCreate/testInspectCreate.module";

@NgModule({
    imports: [
      BrowserModule,
      CommonModule,
      FormsModule,
      TestInspectCreateModule,
      UIRouterModule.forChild({
        states: [
            testInspectState
        ]
      }),
    ],
    declarations: [ TestInspectComponent ],
    entryComponents: []
  })
  export class TestInspectModule { }
  