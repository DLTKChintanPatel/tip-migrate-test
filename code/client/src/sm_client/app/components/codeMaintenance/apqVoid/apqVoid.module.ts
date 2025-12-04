import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

import { ApqvoidqueryModule } from './apqVoidQuery/apqVoidQuery.module';
import { ApqvoidlistModule } from './apqVoidList/apqVoidList.module';
import { ApqvoidformModule } from './apqVoidForm/apqVoidForm.module';
import { ApqVoid }  from './apqVoid.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        ApqvoidqueryModule, ApqvoidlistModule,
        ApqvoidformModule,
        ApqVoid
    ],
})
class ApqVoidModule { }

export { ApqVoidModule };
