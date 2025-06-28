import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { eventsFormViewState } from './eventsFormView.state';
import { EventsFormViewComponent } from './eventsFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceFormViewModule,
        UIRouterModule.forChild({
            states: [
                eventsFormViewState
            ]
        }),
        GridModule,
    ],
    declarations: [EventsFormViewComponent]
})
class EventsFormViewModule { }

export { EventsFormViewModule };
