import { NgModule  } from "@angular/core";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { MaterialExpirationWarningMessagesComponent  } from './materialExpirationWarningMessages.component';

@NgModule({
    imports: [
        GridModule,
        MaterialExpirationWarningMessagesComponent
    ],
    exports: [MaterialExpirationWarningMessagesComponent],
})
export class MaterialExpirationWarningMessagesModule {}
