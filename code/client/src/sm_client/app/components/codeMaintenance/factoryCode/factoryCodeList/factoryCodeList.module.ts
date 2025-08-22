import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FactoryCodeList } from './factoryCodeList.component';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        GridModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        FactoryCodeList
    ],
})

class FactoryCodeListModule { }

export { FactoryCodeListModule };