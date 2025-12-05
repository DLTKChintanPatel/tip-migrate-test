import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { StepOrderFindFormComponent } from "./stepOrderFindForm.component";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        CommonModule,
        FindFormButtonRowModule,
        GridModule,
        StepOrderFindFormComponent
    ],
    exports: [
        StepOrderFindFormComponent
    ],
})
class StepOrderFindFormModule { }

export { StepOrderFindFormModule };