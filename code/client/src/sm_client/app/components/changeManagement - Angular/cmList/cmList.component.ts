import { AfterViewInit, Component, OnDestroy, OnInit } from "@angular/core";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { QueryBuilderConfig, QueryBuilderField, QueryBuilderQueryType, QueryParamsType } from "../../tipBasicComponents/query-builder/query-builder.types";
import { ChangeManagementDomain } from "../changeManagement.domain";
import { ChangeManagementService } from "../changeManagement.svc";
import { ChangemanagementCommonController } from "../changeManagementCommon.controller";
import { CmListService } from "./cmList.svc";

export interface ApqProcessQueryParams extends QueryRequestDTO {
    previewQuery?: boolean;
}
@Component({
    templateUrl: './cmList.html',
    selector: 'cm-list'
})
export class CmListComponent extends ChangemanagementCommonController implements OnInit, OnDestroy, AfterViewInit {
    queryArg: QueryBuilderConfig;
    autoload: boolean;
    addCol: {[key: string]: QueryBuilderField;}
    
    constructor( public domain: ChangeManagementDomain, public tipSharedService: TipSharedService, public cmListService: CmListService,
        public notificationService: NotificationService, public changeManagementService: ChangeManagementService) {
        super('cmList', domain, tipSharedService, notificationService, changeManagementService);
        this.addCol = {
            "showDetail": {
                    "display": true,
                    "label":   'SHOW_DETAIL',
                    "val":     this.domain.showDetail
                }
            };
        this.queryArg = {
            "queryType":    'APQ',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     this.autoload,
            "addCol":       this.addCol
        };

    }
    
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {

    }

    queryData(queryParams: QueryParamsType) {
        //this.loadApqList(queryParams.params);
    }
}