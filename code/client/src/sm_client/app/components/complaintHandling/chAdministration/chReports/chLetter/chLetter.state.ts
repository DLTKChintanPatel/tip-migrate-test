'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { ChLetter } from "./chLetter.component";

export const chLetterState: Ng2StateDeclaration = { 
  name: "app.chreports.chletter",
  url: "/chletter",
  component: ChLetter,
};