import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ClassSchedulingListComponent } from "./classSchedulingList.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        QueryBuilderModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        ClassSchedulingListComponent
    ],
})
export class ClassSchedulingListModule {}