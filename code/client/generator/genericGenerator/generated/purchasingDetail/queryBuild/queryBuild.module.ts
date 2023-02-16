import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { queryBuildState } from "./queryBuild.state";
import { QueryBuild } from "./queryBuild.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                queryBuildState
            ]
        })
    ],
    declarations: [ QueryBuild ]
})

export class QueryBuildModule {};