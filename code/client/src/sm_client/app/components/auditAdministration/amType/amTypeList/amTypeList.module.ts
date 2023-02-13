import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { amTypeListState } from "./amTypeList.state";
import { CommonModule } from "@angular/common";
import { AmTypeListComponent } from './amTypeList.component';

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                amTypeListState
            ]
        }),
    ],
    declarations: [AmTypeListComponent],
    entryComponents: []
})
class AmTypeListModule {};
export { AmTypeListModule };