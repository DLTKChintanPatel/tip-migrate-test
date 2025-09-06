import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

import { RouterModule } from "@angular/router";
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { ProgramCodeList } from "./programCodeList.component";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
// MIGRATION: UI-Router state disabled during Angular Router migration
// 

@NgModule({
    imports: [
        GridModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule.forChild([
  {
    path: '',
  }
]),
        ProgramCodeList
    ],
})
class ProgramCodeListModule { }

export { ProgramCodeListModule };