import { NgModule  } from "@angular/core";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
import { CommonCriteriaFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module';
import { DxTextBoxModule } from 'devextreme-angular';

@NgModule({
    imports: [
        GridModule,
        CommonModule,
        CommonCriteriaFindFormModule,
        DxTextBoxModule,
        RouterModule.forChild([
  {
    path: '',
  }
])
    ],
})
export class AmaudittypetocommoncritModule {}