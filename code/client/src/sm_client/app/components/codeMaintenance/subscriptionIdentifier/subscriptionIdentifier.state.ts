import {Ng2StateDeclaration} from "@uirouter/angular";
import {SubscriptionIdentifier} from './subscriptionIdentifier.component';
 
export const subscriptionIdentifierState: Ng2StateDeclaration = {
  name: "app.codemaintenance.subscriptionidentifier",
  url: "/subscriptionidentifier",
  component: SubscriptionIdentifier,
  abstract: true
};