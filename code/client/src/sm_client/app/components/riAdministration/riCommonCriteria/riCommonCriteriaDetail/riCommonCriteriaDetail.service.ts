import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CriteriaBaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/criteriaBaseRequestDTO.model";
import { GetAQLListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAQLListRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { RiCriteriaReqToolListRequestDTO } from "src/sm_client/app/common/dataservice/dto/riCriteriaReqToolListRequestDTO.model";
import { TipGridColumn } from "../../../tipBasicComponents/grid/grid.types";

export class RiCommonCriteriaDetailService {
    constructor (private angularDataService: AngularDataService ) {}

    getRiCommCritHistory(request: CriteriaBaseRequestDTO) {
        return this.angularDataService.getRiCommCritHistory(request).pipe(map(response => response.body));
    }

    getCommCritDescriptionListsData() {
        return this.angularDataService.getCommCritDescriptionListsData().pipe(map(response => response.body));
    }

    getAqlSampleList(request: GetAQLListRequestDTO) {
        return this.angularDataService.getAqlSampleList(request).pipe(map(response => response.body));
    }

    getMemoText ( request: MemoRequestDTO ) {
        return this.angularDataService.getMemo( request ).pipe(map(response => response.body));
    }

    getRequiredToolsGridList(params: RiCriteriaReqToolListRequestDTO) {
        return this.angularDataService.getRiCriteriaReqToolList(params).pipe(map(response => response.body));
    }

    getrequiredToolsGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'assetName',
                "caption":   lang['ASSET_NUMBER_ASSET_FAMILY']
            },
            {
                "alignment":    'center',
                "dataField":    'assetType',
                "allowEditing": false,
                "caption":      lang['ASSET_TYPE']
            } ];
        return columns;
    }

}
