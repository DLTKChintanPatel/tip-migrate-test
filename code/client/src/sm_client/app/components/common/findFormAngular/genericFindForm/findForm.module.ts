import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { FindFormComponent } from "./findForm.component";
import { FindFormButtonRowModule } from './findFormButtonRow/findFormButtonRow.module';

@NgModule({
    imports: [
        FindFormButtonRowModule,
        CommonModule,
        GridModule
    ],
    declarations: [FindFormComponent],
    exports: [
        FindFormComponent
    ],
})
class FindFormModule { }

export { FindFormModule };