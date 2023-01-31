import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { ChTypeRelationsComponent } from "./chTypeRelations.component";
import { chTypeRelationsState } from "./chTypeRelations.state";
import { ChTypeRelCaTypeModule } from "./chTypeRelCaType/ChTypeRelCaType.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule,
        UIRouterModule.forChild({
            states: [
                chTypeRelationsState
            ],
        }),
        ChTypeRelCaTypeModule,
    ],
    declarations: [ChTypeRelationsComponent]
})

class ChTypeRelationsModule {  }
export { ChTypeRelationsModule };