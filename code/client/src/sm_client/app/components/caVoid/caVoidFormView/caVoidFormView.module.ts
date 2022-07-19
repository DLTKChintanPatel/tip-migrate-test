import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { caVoidFormViewState } from './caVoidFormView.state';
import { CaVoidFormView } from './caVoidFormView.component';
import { TipAttributeDirectivesModule } from '../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        caVoidFormViewState
      ]
    }),
  ],
  declarations: [CaVoidFormView]
})
class CaVoidFormViewModule { }

export { CaVoidFormViewModule };
