import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { QueryBuilderComponent } from "./query-builder.component";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
    ],
    declarations: [QueryBuilderComponent],
    exports: [
        QueryBuilderComponent
    ]
})
class QueryBuilderModule { }

export { QueryBuilderModule };