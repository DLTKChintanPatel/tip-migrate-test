import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

// MIGRATION: State files will be converted to Angular Router routes
// import { passOrFailCodeRelationState } from ...;
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { PassOrFailCodeRelationComponent } from "./passOrFailCodeRelation.component";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    DevExtremeModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [PassOrFailCodeRelationComponent],
  
})
class PassOrFailCodeRelationModule { }

export { PassOrFailCodeRelationModule };
