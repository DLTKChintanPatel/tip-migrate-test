


import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { HostMappingComponent } from "./hostMapping.component";
import { hostMappingState } from "./hostMapping.state";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                hostMappingState
            ]
        }),
    ],
    declarations: [ HostMappingComponent ]
})

export class HostMappingModule {};