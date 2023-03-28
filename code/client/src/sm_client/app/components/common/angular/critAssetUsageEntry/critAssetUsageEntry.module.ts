import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CritAssetUsageEntryComponent } from './critAssetUageEntry.component';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';

@NgModule({
  declarations: [CritAssetUsageEntryComponent],
  imports: [
    CommonModule,
    GridModule
  ],
  exports: [
    CritAssetUsageEntryComponent
  ]
})
export class CritAssetUsageEntryModule { }
