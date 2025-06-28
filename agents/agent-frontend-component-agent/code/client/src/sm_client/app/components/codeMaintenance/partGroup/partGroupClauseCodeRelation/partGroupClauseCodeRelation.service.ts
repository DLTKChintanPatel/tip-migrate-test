import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { PurchasingDetailClauseListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailClauseListRequestDTO.model';
import { PartGroupClauseCodeRelationListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partGroupClauseCodeRelationListRequestDTO.model';
import { ClauseCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/clauseCodeListRequestDTO.model';
import { PartGroupClauseCodeRelationUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partGroupClauseCodeRelationUpdateRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class PartGroupClauseCodeRelationService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getPurchasingDetailClauseList( params: PurchasingDetailClauseListRequestDTO ) {
        return this.angularDataService. getPurchasingDetailClauseList(params).pipe(
            map(response => response.body)
        );
    }

    listPartGroupClauseCodeRelations( params: PartGroupClauseCodeRelationListRequestDTO ) {
        return this.angularDataService.listPartGroupClauseCodeRelations(params).pipe(
            map(response => response.body)
        );
    }

    
    listClauseCodes( params: ClauseCodeListRequestDTO ) {
        return this.angularDataService.listClauseCodes(params).pipe(
            map(response => response.body)
        );
    }

    saveUpdatePartGroupClauseCodeRelation( params: PartGroupClauseCodeRelationUpdateRequestDTO ) {
        return this.angularDataService.saveUpdatePartGroupClauseCodeRelation(params).pipe(
            map(response => response.body)
        );
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(
            map(response => response.body));
    }
}