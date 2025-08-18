import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { CmTypeRelCaTypeComponent } from './cmTypeRelCaType.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { cmTypeRelCaTypeState } from ...;
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [CmTypeRelCaTypeComponent],
  
})
class CmTypeRelCaTypeModule { }

export { CmTypeRelCaTypeModule };
