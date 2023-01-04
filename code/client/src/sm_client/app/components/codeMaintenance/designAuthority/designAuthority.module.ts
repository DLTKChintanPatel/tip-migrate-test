import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { DesignAuthorityQueryModule } from './designAuthorityQuery/designAuthorityQuery.module';
import { DesignAuthorityListModule } from './designAuthorityList/designAuthorityList.module';
import { DesignAuthorityFormViewModule } from './designAuthorityFormView/designAuthorityFormView.module';
import { designAuthorityState } from './designAuthority.state';
import { DesignAuthority }  from './designAuthority.component';

@NgModule({
    imports: [
        CommonModule,
         UIRouterModule.forChild({
            states: [
              designAuthorityState
            ]
        }),      
        DesignAuthorityQueryModule,
        DesignAuthorityListModule,
        DesignAuthorityFormViewModule,
    ],
    declarations: [ DesignAuthority ],
    entryComponents: [],
})
class DesignAuthorityModule {};

export { DesignAuthorityModule };
