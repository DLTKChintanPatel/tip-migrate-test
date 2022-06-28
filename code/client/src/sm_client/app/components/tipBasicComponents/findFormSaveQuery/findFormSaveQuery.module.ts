import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormSaveQueryComponent } from "./findFormSaveQuery.component";

@NgModule({
    imports: [
        FormsModule,
        BrowserModule,
    
    ],
    declarations: [
        FindFormSaveQueryComponent
    ],
    exports: [
        FindFormSaveQueryComponent
    ]
})
class FindFormSaveQueryModule { }

export { FindFormSaveQueryModule };