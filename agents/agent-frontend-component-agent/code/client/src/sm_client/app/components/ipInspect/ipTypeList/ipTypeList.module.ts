import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';;
import {IpTypeList} from "./ipTypeList.component";
import {IpTypeListState} from "./ipTypeList.state";
import {GridModule} from "../../tipBasicComponents/grid/grid.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                IpTypeListState
            ]
        }),
        GridModule,

    ],
    declarations: [IpTypeList]
})
class IpTypeListModule { }

export { IpTypeListModule };
