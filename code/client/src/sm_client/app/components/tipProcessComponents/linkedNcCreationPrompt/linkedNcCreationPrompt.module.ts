import { NgModule  } from "@angular/core";
import { TipLinkedNcCreationPromptComponent } from "./linkedNcCreationPrompt.component";
import { GridModule } from '../../tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        GridModule
    ],
    declarations: [
        TipLinkedNcCreationPromptComponent
    ],
    exports: [
        TipLinkedNcCreationPromptComponent
    ],})
class LinkedNcCreationPromptModule { }

export { LinkedNcCreationPromptModule };