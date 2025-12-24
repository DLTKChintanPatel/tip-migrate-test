import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { DevExtremeModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// 
// MIGRATION: State import disabled
// MIGRATION: Removed bogus DefectLocationFindFormModule import - empty class from component file

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DevExtremeModule,
        GridModule,
        // MIGRATION: Removed DefectLocationFindFormModule - was empty bogus class
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
  }
]),
    ],
    declarations: [
        // No declarations - standalone components managed separately
    ],
    exports: [
        // No exports - standalone components used directly
    ]
})
export class CatypereldefectlocationModule {}