// MIGRATION: UI-Router state temporarily disabled during Angular Router migration
// This state will be converted to Angular Router route configuration

// Original UI-Router state:
/*
import {Ng2StateDeclaration} from "@uirouter/angular";
import {ReceivingDelivery} from "./receivingDelivery.component";

export const ReceivingDeliveryState: Ng2StateDeclaration = {
    name: "app.processmonthlyresults.receivingdelivery",
    url: "/receivingdelivery",
    component: ReceivingDelivery,
    params: {
        "ratingBySupplier":      null,
        "ratingByPartNumber":    null,
        "ratingByCommodityCode": null,
        "supplier":              null,
        "ratingMonth":           null,
        "ratingYear":            null,
        "businessUnit":          null,
        "doNotCalculateRating":  null
      }
};
*/

// TODO: Convert to Angular Router route in centralized routing configuration
