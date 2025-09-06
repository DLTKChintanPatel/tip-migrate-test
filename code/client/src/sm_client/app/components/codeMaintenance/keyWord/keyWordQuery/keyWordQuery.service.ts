'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {KeywordRequestDTO} from "src/sm_client/app/common/dataservice/dto/keywordRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class KeyWordQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getKeywordList(params: KeywordRequestDTO) {
    return this.angularDataService.getKeywordList(params).pipe(
      map(response => response.body)
    );
  }
}
