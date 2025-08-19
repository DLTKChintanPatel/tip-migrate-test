// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DmVoidDocument } from './dmVoidDocument.component';

export const dmVoidDocumentRoute: Route = {
  path: 'dmvoiddocument',
  component: DmVoidDocument,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.dmvoiddocument"
UI-Router: url: "/dmvoiddocument"
UI-Router: abstract: true
Angular Router: path: "dmvoiddocument" with children array
*/