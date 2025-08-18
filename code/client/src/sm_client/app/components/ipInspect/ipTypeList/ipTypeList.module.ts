import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';;
import {IpTypeList} from "./ipTypeList.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {IpTypeListState} from "./ipTypeList.state";
import {GridModule} from "../../tipBasicComponents/grid/grid.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GridModule,],
    declarations: [IpTypeList]
})
class IpTypeListModule { }

export { IpTypeListModule };
