import { NgModule  } from "@angular/core";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { FindFormGridComponent  } from './findFormGrid.component';

@NgModule({
    imports: [
        GridModule,
        FindFormGridComponent
    ],
    exports: [
        FindFormGridComponent
    ],
})
class FindFormGridModule { }

export { FindFormGridModule };