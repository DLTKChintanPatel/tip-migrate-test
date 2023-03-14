import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { fmeListState } from "./fmeList.state";
import { FmeListComponent } from "./fmeList.component";
import { FormsModule } from "@angular/forms";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        QueryBuilderModule,
        UIRouterModule.forChild({
            states: [fmeListState]
        })
    ], 
    declarations: [FmeListComponent]
})
class FmeListModule {}; 
export {FmeListModule};