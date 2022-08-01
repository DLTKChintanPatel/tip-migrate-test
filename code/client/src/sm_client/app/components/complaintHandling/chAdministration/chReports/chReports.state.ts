'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { ChReports } from "./chReports.component";

export const chReportsState: Ng2StateDeclaration = { 
  name: "app.chreports1",
  url: "/chreports1",
  component: ChReports,
  abstract: true
};