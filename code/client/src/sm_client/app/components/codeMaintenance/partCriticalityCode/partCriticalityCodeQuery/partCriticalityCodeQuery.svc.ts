// LINT_TAG 91B5B1D5F3C6B86FD23B1AA346F70B7FA40B7D17AD925791090D3D9DE2BA4BB8
'use strict';

import DataService from "../../../../common/dataservice/dataService";

import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root',
})

export class PartCriticalityCodeQueryService {
    dataService: DataService;
    constructor ( dataService: DataService ) {
        this.dataService = dataService;
    }

    listPartCriticalities(params: any) {
        console.log("IN NEW ANGULAR SERVICE")
        return this.dataService.listPartCriticalities(params).then(result => result.data);
    }

}