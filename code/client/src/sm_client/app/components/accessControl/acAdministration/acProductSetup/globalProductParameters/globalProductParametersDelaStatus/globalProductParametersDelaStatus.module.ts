import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {GlobalProductParametersDelaStatusComponent} from './globalProductParametersDelaStatus.component';
// MIGRATION: Replacing UI-Router with Angular Router
import {RouterModule} from '@angular/router';
// MIGRATION: State import disabled
// import {globalProductParametersDelaStatusState} from './globalProductParametersDelaStatus.state';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GlobalProductParametersDelaStatusComponent,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
            {
                path: '',
            }
        ])
    ],
    exports: [
        GlobalProductParametersDelaStatusComponent
    ]
})
class GlobalProductParametersDelaStatusModule {
}

export { GlobalProductParametersDelaStatusModule };
