import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { EndUsePartModelLoginIdRelation } from './endUsePartModelLoginIdRelation.component';
import { DxTextBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { CommonModule } from "@angular/common";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';

@NgModule({
    imports: [
        FormsModule,
        GridModule,
        TipAttributeDirectivesModule,
        CommonModule,
        DxTextBoxModule,
        LoginIdFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        EndUsePartModelLoginIdRelation
    ],
})
class EndUsePartModelLoginIdRelationModule { }

export { EndUsePartModelLoginIdRelationModule };