import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { DevExtremeModule } from "devextreme-angular";

import { ChTypeRelProgramCodeComponent } from './ChTypeRelProgramCode.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { ProgramFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DevExtremeModule,
        GridModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ProgramFindFormModule,
        ChTypeRelProgramCodeComponent
    ],
})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],})
class ChTypeRelProgramCodeModule { }

export { ChTypeRelProgramCodeModule };
