import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { amTypeRelationsState } from "./amTypeRelations.state";
import { AmTypeRelations } from "./amTypeRelations.component";
import { AmTypeCATypeRelationModule } from "./amTypeCATypeRelation/amTypeCATypeRelation.module";
import { PassOrFailCodeRelationModule } from "./passOrFailCodeRelation/passOrFailCodeRelation.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    AmTypeCATypeRelationModule,
    PassOrFailCodeRelationModule,
    UIRouterModule.forChild({
      states: [
        amTypeRelationsState
      ]
    }),
  ],
  declarations: [ AmTypeRelations ]
})
class AmTypeRelationsModule { }

export { AmTypeRelationsModule };
