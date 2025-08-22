// LINT_TAG B0FCB3B2E68347DAC226350A2667A6D8D8BEA01797E735F92DC1AE369613AAA2
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { DmProcessReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmProcessReportRequestDTO.model';
import { DmProcessReport } from 'src/sm_client/app/common/dataservice/domain/dmProcessReport.model';

@Injectable({
    providedIn: 'root',
})

export class DmHeaderPageService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }

    deleteDmHeaderPage(params: DmProcessReport) {
        return this.angularDataService.deleteDmHeaderPage(params).pipe(
            map(response => response.body)
        );
    }

    updateSaveDmHeaderPage(params: DmProcessReportRequestDTO) {
        return this.angularDataService.saveUpdateDmHeaderPage(params).pipe(
            map(response => response.body)
        );
    }
}
