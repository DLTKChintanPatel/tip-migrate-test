import {FormsModule} from '@angular/forms';
import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {chartState} from './chart.state';
import {Chart} from './chart.component';
import {TipAttributeDirectivesModule} from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                chartState
            ]
        }),
    ],
    declarations: [Chart]
})
class ChartModule {
}

export {ChartModule};
