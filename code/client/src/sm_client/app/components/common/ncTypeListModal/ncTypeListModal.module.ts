import { NgModule  } from "@angular/core";
import { NcTypeListModal } from "./ncTypeListModal.component";
import { CommonModule } from "@angular/common";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        NcTypeListModal
    ],
    exports: [
        NcTypeListModal
    ],
})
export class NcTypeListModalModule {}