import { NgModule  } from "@angular/core";
import { CommonModule } from '@angular/common';
import { TipLinkedCaCreationPromptComponent } from './tip-linked-ca-creation-prompt.component';
import { GridModule } from '../../tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        TipLinkedCaCreationPromptComponent
    ],
    exports: [
        TipLinkedCaCreationPromptComponent
    ],
})
export class TipLinkedCaCreationPromptModule {}
