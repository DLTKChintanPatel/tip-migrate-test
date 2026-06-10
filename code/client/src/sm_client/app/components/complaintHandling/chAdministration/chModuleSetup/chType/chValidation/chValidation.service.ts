'use strict';
import { Injectable } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

@Injectable({
    providedIn: 'root'
})
export class ChValidationService {
    constructor(private tipSharedService: TipSharedService) {
    }
}
