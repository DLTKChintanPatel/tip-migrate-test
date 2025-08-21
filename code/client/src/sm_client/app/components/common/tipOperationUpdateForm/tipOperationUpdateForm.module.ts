import { NgModule  } from "@angular/core";
import { CommonModule } from '@angular/common';
import { TipOperationUpdateFormComponent } from './tipOperationUpdateForm.component';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        TipOperationUpdateFormComponent
    ],
    exports: [
        TipOperationUpdateFormComponent
    ],
})
export class TipOperationUpdateFormModule {}
