import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
import {programCodeListRoute} from './programCodeList.state';

@NgModule({
    imports: [
        GridModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./programCodeList').then(m => m.programCodeListRoute)
  }
]),
        ProgramCodeList
    ],
})
class ProgramCodeListModule { }

export { ProgramCodeListModule };