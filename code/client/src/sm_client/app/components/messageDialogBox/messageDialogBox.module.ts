import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MessageDialogBox } from "./messageDialogBox.component";
import { FormsModule } from "@angular/forms";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
    ],
    declarations: [ MessageDialogBox ]
})

export class MessageDialogBoxModule {};