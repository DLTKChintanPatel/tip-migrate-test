// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CustomerMasterContact } from './customerMasterContact.component';

export const customerMasterContactRoute: Route = {
  path: 'customermastercontact',
  component: CustomerMasterContact
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.customermaster.customermastercontact"
UI-Router: url: "/customermastercontact"
Angular Router: path: "customermastercontact"
*/