import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { vmrQueryBuildState } from "./vmrQueryBuild.state";
import { VmrQueryBuild } from "./vmrQueryBuild.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                vmrQueryBuildState
            ]
        })
    ],
    declarations: [ VmrQueryBuild ]
})

export class VmrQueryBuildModule {};