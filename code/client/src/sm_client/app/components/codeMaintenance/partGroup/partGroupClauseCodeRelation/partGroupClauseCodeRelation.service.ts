import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { PurchasingDetailClauseListRequestDTO } from '../../../../common/dataservice/dto/purchasingDetailClauseListRequestDTO.model';
import { PartGroupClauseCodeRelationListRequestDTO } from '../../../../common/dataservice/dto/partGroupClauseCodeRelationListRequestDTO.model';
import { ClauseCodeListRequestDTO } from '../../../../common/dataservice/dto/clauseCodeListRequestDTO.model';
import { PartGroupClauseCodeRelationUpdateRequestDTO } from '../../../../common/dataservice/dto/partGroupClauseCodeRelationUpdateRequestDTO.model';
import { MemoRequestDTO } from '../../../../common/dataservice/dto/memoRequestDTO.model';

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