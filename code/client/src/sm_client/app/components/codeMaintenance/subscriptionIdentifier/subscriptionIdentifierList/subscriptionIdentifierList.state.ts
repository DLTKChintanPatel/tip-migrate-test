import {Ng2StateDeclaration} from "@uirouter/angular";
import { SubscriptionIdentifierList } from './subscriptionIdentifierList.component';
 
export const subscriptionIdentifierListState: Ng2StateDeclaration = {
  name: "app.codemaintenance.subscriptionidentifier.subscriptionidentifierlist",
  url: "/subscriptionidentifierlist",
  component: SubscriptionIdentifierList
};