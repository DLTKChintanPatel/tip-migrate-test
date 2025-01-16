import { CommonModule } from '@angular/common';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from '@uirouter/angular';
import { NgModule } from '@angular/core'; 
import { IssuedToUpdate } from './issuedToUpdate.component';
import { IssuedToUpdateState } from './issuedToUpdate.state';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { LoginIdFindFormModule } from '../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { WorkOrderFindFormModule } from '../../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
import { AssetNumberFindFormModule } from '../../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module';
import { FactoryFindFormModule } from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { WorkCenterFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { ProgramFindFormModule } from "../../../../common/findFormAngular/programFindForm/programFindForm.module";
import { DxHtmlEditorModule } from 'devextreme-angular';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        LoginIdFindFormModule,
        WorkOrderFindFormModule,
        AssetNumberFindFormModule,
        FactoryFindFormModule,
        LocationFindFormModule,
        WorkCenterFindFormModule,
        ProgramFindFormModule,
        DxHtmlEditorModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                IssuedToUpdateState
            ]
        }),
    ],
    declarations: [IssuedToUpdate],
    
})

export class IssuedToUpdateModule { };