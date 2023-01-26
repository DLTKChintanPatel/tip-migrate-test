// LINT_TAG 718A48FB11FC1BF1D8E587508CC0A597D02D5BC2611789267BFCC0A5DA4361AE
'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})

export class SampleMethodToSampleSizeService {
    angularDataService: AngularDataService;
    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }
}
