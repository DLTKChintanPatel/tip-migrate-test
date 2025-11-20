'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { map } from "rxjs";
import { TipGridColumn } from "../../../tipBasicComponents/grid/grid.types";
import { RoutingListRequestDTO } from "src/sm_client/app/common/dataservice/dto/routingListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
export class MdRoutingListService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

      getRoutingListWithPagination(params: RoutingListRequestDTO) {
        console.log("🔧 IN SERVICE.. calling getRoutingListWithPagination");
        console.log("🔧 Service received params:", params);
        console.log("🔧 Service received loadOptions:", params.loadOptions);
      return this.angularDataService.getRoutingListWithPagination(params).pipe(
          map(response => {
              console.log("🔧 Service response:", response);
              return response.body;
          })
      );
      console.log("RESPONSE IN SERVICE")
  }

  // ✅ ADD THIS METHOD - Same as ItemMaster grid columns
  getListGridColumns(lang: Map<string, string>, isBUOracleERPIntegrated?: boolean) {
      let columns: Array<TipGridColumn> = [
          {
              "alignment": 'center',
              "dataField": 'routeCode',
              "caption": lang["ROUTE_CODE"]
          },
          {
              "alignment": 'center',
              "dataField": 'routeDesc',
              "caption": lang["DESCRIPTION"]
          },
          {
              "alignment": 'center',
              "dataField": 'auditTrailRevision',
              "caption": lang["AUDIT_TRAIL_REVISION"]
          },
          {
              "alignment": 'center',
              "dataField": 'routeNumber',
              "caption": lang["ROUTING_NUMBER"]
          },
          {
              "alignment": 'center',
              "dataField": 'routingRevision',
              "caption": lang["ROUTING_REVISION"]
          },
          {
              "alignment": 'center',
              "dataField": 'routeType',
              "caption": lang["ROUTING_TYPE"]
          },
          {
              "alignment": 'center',
              "dataField": 'alternate',
              "caption": lang["ALTERNATE"]
          },
          {
              "alignment": 'center',
              "dataField": 'hostOrganization',
              "caption": lang['HOST_ORG']
          },
          {
              "alignment": 'center',
              "dataField": 'hostManaged',
              "caption": lang['HOST_MANAGED'],
              "dataType": 'boolean',
              "calculateCellValue": function (data) {
                  return (data.hostManaged == 'T' || data.hostManaged == true) ? true : false;
              }
          },
          {
              "alignment": 'center',
              "dataField": 'routingSequenceId',
              "caption": lang["ROUTE_SEQ_ID"]
          },
          {
              "alignment": 'center',
              "dataField": 'origRouteCode',
              "caption": lang["ORIGINAL_ROUTE_CODE"]
          },
          {
              "alignment": 'center',
              "dataField": 'supersedePrev',
              "caption": lang["SUPERSEDE_PREVIOUS_REVISIONS"]
          },
          {
              "alignment": 'center',
              "dataField": 'whoModified',
              "caption": lang["REVISED_BY"]
          },
          {
              "alignment": 'center',
              "dataField": 'dateModified',
              "dataType": 'date',
              "format": 'MM/dd/yyyy hh:mm',
              "caption": lang["DATE_REVISED"]
          },
          {
              "alignment": 'center',
              "dataField": 'businessUnit',
              "caption": lang["BUSINESS_UNIT"]
          },
          {
              "alignment": 'center',
              "dataField": 'planNumber',
              "caption": lang["PLAN_NUMBER"]
          },
          {
              "alignment": 'center',
              "dataField": 'planRevision',
              "caption": lang["PLAN_REVISION"]
          }
      ];
      // Add Route Released column for non-Oracle ERP integrated systems
      if (!isBUOracleERPIntegrated) {
          columns.push({
              "alignment": 'center',
              "dataField": 'routeReleased',
              "caption": lang["ROUTING_RELEASED"]
          });
      }
      return columns;
  }
    
}
