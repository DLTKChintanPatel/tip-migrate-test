import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { amTypeRelationsState } from ...;
import { AmTypeRelations } from "./amTypeRelations.component";
import { AmTypeCATypeRelationModule } from "./amTypeCATypeRelation/amTypeCATypeRelation.module";
import { PassOrFailCodeRelationModule } from "./passOrFailCodeRelation/passOrFailCodeRelation.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    AmTypeCATypeRelationModule,
    PassOrFailCodeRelationModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ AmTypeRelations ]
})
class AmTypeRelationsModule { }

export { AmTypeRelationsModule };
