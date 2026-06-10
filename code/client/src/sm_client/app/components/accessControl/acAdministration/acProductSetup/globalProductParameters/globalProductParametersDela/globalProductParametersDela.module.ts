import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {GlobalProductParametersDelaComponent} from './globalProductParametersDela.component';
// MIGRATION: Replacing UI-Router with Angular Router
import {RouterModule} from '@angular/router';
// MIGRATION: State import disabled
// import {globalProductParametersDelaState} from './globalProductParametersDela.state';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GlobalProductParametersDelaComponent,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
            {
                path: '',
            }
        ])
    ],
    exports: [
        GlobalProductParametersDelaComponent
    ]
})
class GlobalProductParametersDelaModule {
}

export { GlobalProductParametersDelaModule };
