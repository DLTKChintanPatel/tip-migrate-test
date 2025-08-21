import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { AmTypeRelations } from "./amTypeRelations.component";
import { AmTypeCATypeRelationModule } from "./amTypeCATypeRelation/amTypeCATypeRelation.module";
import { PassOrFailCodeRelationModule } from './passOrFailCodeRelation/passOrFailCodeRelation.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        AmTypeCATypeRelationModule,
        PassOrFailCodeRelationModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        AmTypeRelations
    ],
})
class AmTypeRelationsModule { }

export { AmTypeRelationsModule };
