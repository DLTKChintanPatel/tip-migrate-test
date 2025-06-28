// // LINT_TAG C334048C180061A48A2B755B31A0F5E6EE33030F3423A2B72239F5C6E9ED0710
// LINT_TAG 16F46420EC78D756FFC424B1E93C5185CABCFA676EA3EAA8B241054D8E675B2C
'use strict';
import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular"; 
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { OperationCodeDetailsComponent } from "./operationCodeDetails.component";
import { operationCodeDetailsState } from "./operationCodeDetails.state";
import { RouteCodeFindFormModule } from "../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { AssetNumberFindFormModule } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { AssetFamilyFindFormModule } from "../../../common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module";
import { ReassigneeFindFormModule } from "../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { NotificationTemplateFindFormModule } from "../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipOperationUpdateFormModule } from "../../../common/tipOperationUpdateForm/tipOperationUpdateForm.module";
import { DevExtremeModule } from "devextreme-angular";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      TipAttributeDirectivesModule,
      GridModule,
      DevExtremeModule,
      RouteCodeFindFormModule,
      AssetNumberFindFormModule,
      AssetFamilyFindFormModule,
      ReassigneeFindFormModule,
      NotificationTemplateFindFormModule,
      TipAttachmentBarModule,
      TipOperationUpdateFormModule,
      UIRouterModule.forChild({
        states: [
            operationCodeDetailsState
        ]
      }),
    ],
    declarations: [OperationCodeDetailsComponent]
  })

class OperationCodeDetailsModule { }

export { OperationCodeDetailsModule };