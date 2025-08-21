import { NgModule  } from "@angular/core";
import { NcTypeListModal } from "./ncTypeListModal.component";
import { CommonModule } from "@angular/common";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    declarations: [
        NcTypeListModal
    ],
    imports: [
        CommonModule,
        GridModule],
    exports: [
        NcTypeListModal
    ],})
export class NcTypeListModalModule {}