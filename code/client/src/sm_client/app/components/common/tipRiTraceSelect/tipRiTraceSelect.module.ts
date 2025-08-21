import { NgModule  } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from '@angular/common';
import { TipRiTraceSelectComponent } from './tipRiTraceSelect.component';
import { FormsModule } from '@angular/forms';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        GridModule,
        TipRiTraceSelectComponent
    ],
    exports: [
        TipRiTraceSelectComponent
    ],
})
export class TipRiTraceSelectModule {}
