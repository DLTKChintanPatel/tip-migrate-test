import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { SmartSearchComponent } from "./smart-search.component";
import { SmartSearchService } from "./smart-search.service";

@NgModule({
    imports: [
        CommonModule,
        FormsModule
    ],
    declarations: [ SmartSearchComponent ],
    providers: [ SmartSearchService ],
    exports: [
        SmartSearchComponent
    ]
})

export class SmartSearchModule {};