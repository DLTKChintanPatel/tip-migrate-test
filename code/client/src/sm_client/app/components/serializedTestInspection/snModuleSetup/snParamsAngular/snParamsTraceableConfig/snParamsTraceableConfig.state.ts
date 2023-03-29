import { Ng2StateDeclaration } from "@uirouter/angular";
import { SnParamsTraceableConfig } from "./snParamsTraceableConfig.component";

export const snParamsTraceableConfigState: Ng2StateDeclaration = { 
    name: "app.snparams.snparamstraceableconfig",
    url: "/snparamstraceableconfig",
    component: SnParamsTraceableConfig,
    abstract: true
};