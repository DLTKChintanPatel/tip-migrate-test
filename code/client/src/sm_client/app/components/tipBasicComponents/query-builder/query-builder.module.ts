import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { QueryBuilderComponent } from "./query-builder.component";
import { NgMultiSelectDropDownModule } from "ng-multiselect-dropdown";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        NgMultiSelectDropDownModule
    ],
    declarations: [QueryBuilderComponent],
    exports: [
        QueryBuilderComponent
    ]
})
class QueryBuilderModule { }

export { QueryBuilderModule };