import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { DefectLocationToDefectRelationDefectCode } from './defectLocationToDefectRelationDefectCode.component';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { DefectCodeFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/defectCodeFindForm/defectCodeFindForm.module';
import { DxTextBoxModule } from "devextreme-angular";
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        GridModule,
        DefectCodeFindFormModule,
        DxTextBoxModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        DefectLocationToDefectRelationDefectCode
    ],
})
class DefectLocationToDefectRelationDefectCodeModule { }

export { DefectLocationToDefectRelationDefectCodeModule };
