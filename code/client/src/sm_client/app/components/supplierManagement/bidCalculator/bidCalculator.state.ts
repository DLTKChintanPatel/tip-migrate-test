'use strict';

import { Ng2StateDeclaration } from "@uirouter/angular";
import { BidCalculatorComponent } from "./bidCalculator.component";

export const bidCalculatorState: Ng2StateDeclaration = {
    name: "app.suppliermanagement.bidcalculator",
    url: "/bidcalculator",
    component: BidCalculatorComponent
};
