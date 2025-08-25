import { NgModule  } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Ca6mPopUpComponent } from "./ca6mPopUp.component";
import { TipTreeListModule } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTreeListModule,
        Ca6mPopUpComponent  // Import standalone component
    ],
    declarations: [
        // Ca6mPopUpComponent removed - standalone components cannot be declared
    ],
    exports: [
        Ca6mPopUpComponent
    ]
})

export class Ca6mPopUpModule {};