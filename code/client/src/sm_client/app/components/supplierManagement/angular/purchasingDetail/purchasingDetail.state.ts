import { Ng2StateDeclaration } from "@uirouter/angular";
import { PurchasingDetail } from "./purchasingDetail.component";

export const purchasingDetailState : Ng2StateDeclaration = {
    /** Modify @name and @url to state and URL required. Present in controller (parent level) or app.controller.js */
    name: 'app.suppliermanagement.angularpurchasingdetail',
    url: '/angularpurchasingdetail',
    component: PurchasingDetail,
    /** remove abstract: true if single page module. */
    abstract: true
}