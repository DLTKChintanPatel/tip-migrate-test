import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from '@uirouter/angular';
import { amTypeState } from './amType.state';
import { AmTypeListModule } from "./amTypeList/amTypeList.module";
import { AmTypeComponent } from './amType.component';

@NgModule({
    imports: [ 
        CommonModule,
        UIRouterModule.forChild({
            states: [
                amTypeState
            ]
        }),
        AmTypeListModule
    ],
    declarations: [AmTypeComponent]
})
class AmTypeModule { }
export { AmTypeModule };