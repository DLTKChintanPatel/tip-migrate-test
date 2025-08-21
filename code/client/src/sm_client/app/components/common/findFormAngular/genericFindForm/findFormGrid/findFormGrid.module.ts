import { NgModule  } from "@angular/core";
import { GridModule } from "../../../../tipBasicComponents/grid/grid.module";
import { FindFormGridComponent  } from './findFormGrid.component';

@NgModule({
    imports: [
        GridModule
    ],
    declarations: [FindFormGridComponent],
    exports: [
        FindFormGridComponent
    ],})
class FindFormGridModule { }

export { FindFormGridModule };