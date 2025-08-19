// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CmVoidFormView } from './cmVoidFormView.component';

export const cmVoidFormViewRoute: Route = {
  path: 'cmvoidform',
  component: CmVoidFormView
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.cmvoid.cmvoidform"
UI-Router: url: "/cmvoidform"
Angular Router: path: "cmvoidform"
*/