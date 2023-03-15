import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { SfeTestInspectComponent } from "./sfeTestInspect.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        BrowserModule,
        UIRouterModule.forChild({
            states: [
            ]
          }),
    ],
    declarations: [SfeTestInspectComponent],
})

export class SfeTestInspectModule {};