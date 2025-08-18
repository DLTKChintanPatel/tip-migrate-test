import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { EndUsePartModelLoginIdRelationState } from ...;
import { EndUsePartModelLoginIdRelation } from './endUsePartModelLoginIdRelation.component';
import { DxTextBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { CommonModule } from "@angular/common";
import { LoginIdFindFormModule } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";

@NgModule({
  imports: [
    FormsModule,
    GridModule,
    TipAttributeDirectivesModule,
    CommonModule,
    DxTextBoxModule,
    LoginIdFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [EndUsePartModelLoginIdRelation]
})
class EndUsePartModelLoginIdRelationModule { }

export { EndUsePartModelLoginIdRelationModule };