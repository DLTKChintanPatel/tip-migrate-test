import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MessageDialogBoxAngular } from "./messageDialogBoxAngular.component";
import { FormsModule } from "@angular/forms";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
    ],
    declarations: [ MessageDialogBoxAngular ]
})

export class MessageDialogBoxAngularModule {};