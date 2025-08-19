// // LINT_TAG EDC7CD874B890DAF056EE394EC1D4397715A09332CC742454F11A2C3DB922510
 'use strict';
 import { CommonModule } from "@angular/common";
 import { NgModule } from "@angular/core";
 import { FormsModule } from "@angular/forms";
 // MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
 import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
 import { FindFormModule } from "../../../../../common/findFormAngular/genericFindForm/findForm.module";
 import { AcSecurityGroupApprovalRelComponent } from "./acSecurityGroupApprovalRel.component";
 import { acSecurityGroupApprovalRelState } from "./acSecurityGroupApprovalRel.state";
 import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
 import { DispositionCodeFindFormModule } from "../../../../../common/findFormAngular/dispositionCodeFindForm/dispositionCodeFindForm.module";
import { ReassigneeFindFormModule } from "../../../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { DxTextBoxModule } from "devextreme-angular";
 
 @NgModule({
     imports: [
       CommonModule,
       FormsModule,
       GridModule,
       FindFormModule,
       TipAttributeDirectivesModule,
       DispositionCodeFindFormModule,
       ReassigneeFindFormModule,
       DxTextBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
     declarations: [AcSecurityGroupApprovalRelComponent]
   })
 
 class AcSecurityGroupApprovalRelModule { }
 
 export { AcSecurityGroupApprovalRelModule };