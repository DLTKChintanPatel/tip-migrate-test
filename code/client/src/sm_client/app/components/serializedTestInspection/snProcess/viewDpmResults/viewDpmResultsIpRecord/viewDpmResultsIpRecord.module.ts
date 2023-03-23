import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { viewDpmResultsIpRecordState } from "./viewDpmResultsIpRecord.state";
import { ViewDpmResultsIpRecord } from "./viewDpmResultsIpRecord.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";


@NgModule({
    imports: [
        CommonModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                viewDpmResultsIpRecordState
            ]
        })
    ],
    declarations: [ ViewDpmResultsIpRecord ]
})

export class ViewDpmResultsIpRecordModule {};