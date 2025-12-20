import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CritAssetUsageEntryComponent } from './critAssetUageEntry.component';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { AssetNumberFindFormModule } from '../../findFormAngular/assetNumberFindForm/assetNumberFindForm.module';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        AssetNumberFindFormModule,
        TipAttributeDirectivesModule,
        CritAssetUsageEntryComponent
    ],
    exports: [
        CritAssetUsageEntryComponent
    ]
})
export class CritAssetUsageEntryModule {}
