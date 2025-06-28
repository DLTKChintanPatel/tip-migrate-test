import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { faiListState } from "./faiList.state";
import { FaiListComponent } from "./faiList.component";
import { FormsModule } from "@angular/forms";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        QueryBuilderModule,
        UIRouterModule.forChild({
            states: [faiListState]
        })
    ], 
    declarations: [FaiListComponent]
})
class FaiListModule {}; 
export { FaiListModule };