import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../common/dataservice/angularDataService.service";
import DataService from "../../common/dataservice/dataService";
import { ChReverseRequestDTO } from "../../common/dataservice/dto/chReverseRequestDTO.model";
import { ChSubscriptionDeleteRequestDTO } from "../../common/dataservice/dto/chSubscriptionDeleteRequestDTO.model";
import { ChSubscriptionListRequestDTO } from "../../common/dataservice/dto/chSubscriptionListRequestDTO.model";
import { ChSubscriptionSaveRequestDTO } from "../../common/dataservice/dto/chSubscriptionSaveRequestDTO.model";
import { ChSubscriptionUpdateRequestDTO } from "../../common/dataservice/dto/chSubscriptionUpdateRequestDTO.model";
import { ChTypeRequestDTO } from "../../common/dataservice/dto/chTypeRequestDTO.model";
import { FindFormLoginIdRequestDTO } from "../../common/dataservice/dto/findFormLoginIdRequestDTO.model";
import { SubscriptionIdentifierListRequestDTO } from "../../common/dataservice/dto/subscriptionIdentifierListRequestDTO.model";
import { dateToFrmtDate } from "../../utils/dateUtils";
import { TipGridColumn } from "../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: "root"
})
export class ComplaintHandlingService {
    constructor(private dataService: DataService, private angularDataService: AngularDataService) {   
    }

    getChTypeList ( ) {
        let userData = this.angularDataService.getUser().getUserData();
        let request: ChTypeRequestDTO = {
            "businessUnit": userData.businessUnit,
        }
        return this.angularDataService.getChTypeList( request ).pipe(map(response => response.body));
    }

    reverseCh ( params: ChReverseRequestDTO ) {
        return this.angularDataService.reverseCh( params ).pipe(map( response => response.body));
    }

    getChSubscriptionList ( params: ChSubscriptionListRequestDTO ) {
        return this.angularDataService.getChSubscriptionList( params ).pipe(map( response => response.body ));
    }

    updateChSubscriptionRelation ( params: ChSubscriptionUpdateRequestDTO ) {
        return this.angularDataService.updateChSubscriptionRelation( params ).pipe(map( response => response.body ));
    }

    saveChSubscriptionRelation ( params: ChSubscriptionSaveRequestDTO ) {
        return this.angularDataService.saveChSubscriptionRelation( params ).pipe(map( response => response.body ));
    }

    deleteChSubscriptionRelation ( params: ChSubscriptionDeleteRequestDTO ) {
        return this.angularDataService.deleteChSubscriptionRelation( params ).pipe(map( response => response.body ));
    }

    getSubscriptionIdentifierList(params: SubscriptionIdentifierListRequestDTO) {
        return this.angularDataService.getSubscriptionIdentsForCodeMaintenance(params).pipe(map(response => response.body));
    }

    getLoginIdList(params: FindFormLoginIdRequestDTO) {
        return this.angularDataService.getLoginIdList(params).pipe(map(response => response.body));
    }

    getChTypeListGridColumns ( lang: Map<string, string> ): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'chType',
                "caption":   lang["CH_TYPE"]
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang["CH_TYPE_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            }
        ];
        return columns;
    }

    getChSubscriptionGridColumns ( lang: Map<string, string>, self: any): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":        'center',
                "dataField":        'loginId',
                "caption":          lang["LOGIN_ID"],
                "editCellTemplate": 'chSubscriptionLoginIdEditTemplate',
                "width": "213px"
            },
            {
                "alignment": 'center',
                "dataField": 'subscriptionIdent',
                "caption":   lang["SUBSCRIPTION_IDENTIFIE"]
            },
            {
                "alignment":    'center',
                "dataField":    'firstName',
                "caption":      lang["FIRST_NAME"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'lastName',
                "caption":      lang["LAST_NAME"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'deptNum',
                "caption":      lang["DEPARTMENT_NUMBER"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'deptName',
                "caption":      lang["DEPARTMENT_NAME"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'phone',
                "caption":      lang["PHONE"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'phoneExtension',
                "caption":      lang["PHONE_EXTENSION"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'email',
                "caption":      lang["EMAIL"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'personnelTitle',
                "caption":      lang["TITLE_OCCUPATION"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":     'center',
                "dataField":     'dateModified',
                "caption":       lang["DATE_REVISED"],
                "allowEditing":  false,
                "cssClass":      'readonly',
                "customizeText": e => e.value ? dateToFrmtDate(e.value) : ''
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang["REVISED_BY"],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    getKeyDataGridColumns ( lang: Map<string, string> ): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'serialNum',
                "caption":   lang["SERIAL_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang["HEAT_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang["DATE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang["LOT_CODE"]
            }
        ];
        return columns;
    }
} 