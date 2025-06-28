import {Ng2StateDeclaration} from "@uirouter/angular";
import {Chart} from './chart.component';

export const chartState: Ng2StateDeclaration = {
    name: "app.suppliermanagement.suppliercommadmin.chart",
    url: "/chart",
    component: Chart
};