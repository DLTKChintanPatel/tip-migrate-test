import { NgModule  } from "@angular/core";
import {FormsModule} from "@angular/forms";
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { DmHeaderPageList } from './dmHeaderPageList.component';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        DmHeaderPageList
    ],
})
class DmHeaderPageListModule { }

export { DmHeaderPageListModule };