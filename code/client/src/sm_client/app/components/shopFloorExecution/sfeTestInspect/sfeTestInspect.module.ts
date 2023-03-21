import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { SfeTestInspectComponent } from "./sfeTestInspect.component";
import { SfeTestInspectCreateModule } from "./sfeTestInspectCreate/sfeTestInspectCreate.module";
import { SfeTestInspectListModule } from "./sfeTestInspectList/sfeTestInspectList.module";
import { sfeTestInspectState } from "./sfeTestInspect.state";
import { SfeTestInspectNcCreateModule } from "./sfeTestInspectNcCreate/sfeTestInspectNcCreate.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        BrowserModule,
        SfeTestInspectCreateModule,
        SfeTestInspectListModule,
        SfeTestInspectNcCreateModule,
        UIRouterModule.forChild({
            states: [
                sfeTestInspectState
            ]
          }),
    ],
    declarations: [SfeTestInspectComponent],
})

export class SfeTestInspectModule {};