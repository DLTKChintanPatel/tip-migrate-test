import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// import { machineCodeListState } from ...;
import { MachineCodeList } from './machineCodeList.component';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [MachineCodeList]
})

class MachineCodeListModule { }

export { MachineCodeListModule };