'use strict';

import { Component, OnInit, OnDestroy } from "@angular/core";
import { DmTypeCommonController } from "./dmTypeCommon.controller";

@Component({
	selector: 'dm-type',
    templateUrl: './dmType.html'
  })
export class DmType extends DmTypeCommonController implements OnInit, OnDestroy {

    constructor() {
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}