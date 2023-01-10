import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { MotdQuery } from "./motdQuery.component";
import { motdQueryState } from "./motdQuery.state";
import { FormsModule } from "@angular/forms";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                motdQueryState
            ]
        })
    ],
    declarations: [ MotdQuery ]
})

export class MotdQueryModule {};