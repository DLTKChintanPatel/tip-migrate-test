// MIGRATION: UI-Router state temporarily disabled during Angular Router migration
// This state will be converted to Angular Router route configuration

// Original UI-Router state:
/*
import { Ng2StateDeclaration } from "@uirouter/angular";
import { NcIdentificationComponent } from "../../../nonconformance/ncIdentification/ncIdentification.component";

export const sfeNcIdentificationState: Ng2StateDeclaration = {
  name: 'app.shopfloorexecution.sfenonconformance.sfencidentification',
  url:  '/sfencidentification',
  component: NcIdentificationComponent,
  params:   {
        "ncType":               null,   //Used on create of new NC
        "ncsn":                 null,
        "ncData":               null,
        "stateToReturn":        null,
        "fromModule":           null,
        "ncDataInfo":           null,
        "isCreateFromOtherMod": false, 
        "fromPartSerialModal": false
        // ncCreateObj : null, /*This parameter is used to pass the current state of the ncCreate controller.
        // The original intent was to save the current state of ncCreate screen across multiple screens within the create workflow. */
        // nonconformanceListDto: null,      /*This parameter is intended to be used to pull or create a new Nonconformance.*/
        // ncSerial: [],
        // fromStateData: null,    //Stores the state of IP Criteria Select for multiple generation of NC from IP looping.
        // fromState: null,
    },
};*/

// TODO: Convert to Angular Router route in centralized routing configuration
