import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DesignAuthorityQueryModule } from './designAuthorityQuery/designAuthorityQuery.module';
import { DesignAuthorityListModule } from './designAuthorityList/designAuthorityList.module';
import { DesignAuthorityFormViewModule } from './designAuthorityFormView/designAuthorityFormView.module';
// MIGRATION: State files will be converted to Angular Router routes
// import { designAuthorityState } from ...;
import { DesignAuthority }  from './designAuthority.component';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        DesignAuthorityQueryModule,
        DesignAuthorityListModule,
        DesignAuthorityFormViewModule
    ],
    declarations: [ DesignAuthority ],
    
})
class DesignAuthorityModule {};

export { DesignAuthorityModule };
