import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FactoryToDefectRelationDefectCode } from './factoryToDefectRelationDefectCode.component';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { CommonModule } from "@angular/common";
import { DxTextBoxModule } from "devextreme-angular";
// import { DefectCodeFindFormModule } from './factoryToDefectRelationDefectCode.component'; // MIGRATION: Module not exported

@NgModule({
    imports: [
        GridModule,
        CommonModule,
        DxTextBoxModule,
        // DefectCodeFindFormModule, // MIGRATION: Module not exported
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        FactoryToDefectRelationDefectCode
    ],
})
class FactoryToDefectRelationDefectCodeModule { }

export { FactoryToDefectRelationDefectCodeModule };
