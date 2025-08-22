import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DeleteAssetsListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/deleteAssetsListRequestDTO.model';
import { DeleteMultipleAssetsRecordedRequestDTO } from 'src/sm_client/app/common/dataservice/dto/deleteMultipleAssetsRecordedRequestDTO.model';
import { GtAssetUsageListSaveDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtAssetUsageListSaveDeleteRequestDTO.model';
import { GtResultToolUsageHistRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtResultToolUsageHistRequestDTO.model';
import { IpAssetUsageListSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipAssetUsageListSaveRequestDTO.model';
import { IpResultToolUsageHistRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipResultToolUsageHistRequestDTO.model';
import { RiAssetUsageListSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riAssetUsageListSaveRequestDTO.model';
import { RiCriteriaMultiReqToolListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riCriteriaMultiReqToolListRequestDTO.model';
import { RiResultToolUsageHistRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riResultToolUsageHistRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { Observable } from 'rxjs';
import { CurrentDateResponseDTO } from 'src/sm_client/app/common/dataservice/dto/currentDateResponseDTO.model';

@Injectable({
  providedIn: 'root'
})
export class CritAssetUsageEntryService {
  
  angularDataService: AngularDataService;
  constructor(angularDataService: AngularDataService) { 
    this.angularDataService = angularDataService;
  }

  getRiMultiCriteriaReqToolList(params: RiCriteriaMultiReqToolListRequestDTO) {
    return this.angularDataService.getRiMultiCriteriaReqToolList(params).pipe(
        map(response => response.body));
  }

  validateToolNumber(toolNum: string, gageValidate: string) {
    return this.angularDataService.validateToolNumber(toolNum, gageValidate).pipe(
        map(response => response.body));
  }

  saveToolUsageList(params: RiAssetUsageListSaveRequestDTO) {
    return this.angularDataService.saveToolUsageList(params).pipe(
        map(response => response.body));
  }

  ipSaveToolList(params: IpAssetUsageListSaveRequestDTO) {
    return this.angularDataService.ipSaveToolList(params).pipe(
        map(response => response.body));
  }

  gtSaveToolList(params: GtAssetUsageListSaveDeleteRequestDTO) {
    return this.angularDataService.gtSaveToolList(params).pipe(
        map(response => response.body));
  }

  deleteMultipleToolUsage(params: DeleteMultipleAssetsRecordedRequestDTO) {
    return this.angularDataService.deleteMultipleToolUsage(params).pipe(
        map(response => response.body));
  }

  ipDeleteToolList(params: DeleteAssetsListRequestDTO) {
    return this.angularDataService.ipDeleteToolList(params).pipe(
        map(response => response.body));
  }

  gtDeleteToolList(params: GtAssetUsageListSaveDeleteRequestDTO) {
    return this.angularDataService.gtDeleteToolList(params).pipe(
        map(response => response.body));
  }

  getRiAssteRecordedHistList(params: RiResultToolUsageHistRequestDTO) {
    return this.angularDataService.getRiAssteRecordedHistList(params).pipe(
        map(response => response.body));
  }

  getIpAssteRecordedHistList(params: IpResultToolUsageHistRequestDTO) {
    return this.angularDataService.getIpAssteRecordedHistList(params).pipe(
        map(response => response.body));
  }

  getGtAssteRecordedHistList(params: GtResultToolUsageHistRequestDTO) {
    return this.angularDataService.getGtAssteRecordedHistList(params).pipe(
        map(response => response.body));
  }

  getAuditTrailListGridColumns(lang) {
      let columns: Array<TipGridColumn> = [
          {
				"id":	'critAssetUsageEntryGrid1',
              "alignment": "center",
              "dataField": 'risn',
              "caption":   lang.RISN,
              "dataType":  'number',
          },
          {
				"id":	'critAssetUsageEntryGrid2',
              "alignment": "center",
              "dataField": 'toolNum',
              "caption":   lang.TOOL_NUMBER,
          },
          {
				"id":	'critAssetUsageEntryGrid3',
              "alignment": 'center',
              "dataField": 'critCode',
              "caption":   lang.CRITERIA_CODE,
          },
          {
				"id":	'critAssetUsageEntryGrid4',
              "alignment": 'center',
              "dataField": 'critType',
              "caption":   lang.CRITERIA_TYPE,
          },
          {
				"id":	'critAssetUsageEntryGrid5',
              "alignment": 'center',
              "dataField": 'critSn',
              "caption":   lang.CRITERIA_SN,
              "dataType":  'number',
          },
          {
				"id":	'critAssetUsageEntryGrid6',
              "alignment": 'center',
              "dataField": 'loginid',
              "caption":   lang.RECORDED_BY,
          },
          {
				"id":	'critAssetUsageEntryGrid7',
              "alignment": 'center',
              "dataField": 'dateUsed',
              "caption":   lang.DATE_RECORDED,
              "dataType":  'datetime',
          },
          {
				"id":	'critAssetUsageEntryGrid8',
              "alignment": 'center',
              "dataField": 'revision',
              "caption":   lang.REVISION,
          },
          {
				"id":	'critAssetUsageEntryGrid9',
              "alignment": 'center',
              "dataField": 'reasonModified',
              "caption":   lang.REASON_MODIFIED,
          },
          {
				"id":	'critAssetUsageEntryGrid10',
              "alignment": 'center',
              "dataField": 'businessUnit',
              "caption":   lang.BUSINESS_UNIT,
          }
      ];
      return columns;
  }

  getAssetListingGridColumns(lang) {
      let columns: Array<TipGridColumn> = [
          {
				"id":	'critAssetUsageEntryGrid11',
              "alignment": 'center',
              "dataField": 'assetName',
              "caption":   lang.ASSET_NUMBER_ASSET_FAMILY
          },
          {
				"id":	'critAssetUsageEntryGrid12',
              "alignment": 'center',
              "dataField": 'req_satisfied',
              "caption":   lang.REQUIRED_SATISFIED,
              "cellTemplate": "reqSatisfiedViewTemplate"
          }
      ];
      return columns;
  }

  getAssetRecordedGridColumns(lang) {
      let column: Array<TipGridColumn> = [{
            "alignment": "center",
            "dataField": 'toolNum',
            "caption":   lang.TOOL_NUMBER,
        },
        {
				"id":	'critAssetUsageEntryGrid13',
            "alignment": "center",
            "dataField": 'toolNumDesc',
            "caption":   lang.ASSET_DESCRIPTION,
        },
        {
				"id":	'critAssetUsageEntryGrid14',
            "alignment": 'center',
            "dataField": 'critCode',
            "caption":   lang.CRITERIA_CODE,
        },
        {
				"id":	'critAssetUsageEntryGrid15',
            "alignment": 'center',
            "dataField": 'critDesc',
            "caption":   lang.CRITERIA_DESC,
        },
        {
				"id":	'critAssetUsageEntryGrid16',
            "alignment": 'center',
            "dataField": 'loginid',
            "caption":   lang.RECORDED_BY,
        },
        {
				"id":	'critAssetUsageEntryGrid17',
            "alignment": 'center',
            "dataField": 'dateUsed',
            "caption":   lang.DATE_RECORDED,
            "dataType":  'datetime',
        },
        {
				"id":	'critAssetUsageEntryGrid18',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT,
        }];
      return column;
  }

  getInspectionCriteriaGridColumns(lang) {
      let columns: Array<TipGridColumn> = [
          {
				"id":	'critAssetUsageEntryGrid19',
              "alignment": 'center',
              "dataField": 'critCode',
              "caption":   lang.CRITERIA_CODE,
          },
          {
				"id":	'critAssetUsageEntryGrid20',
              "alignment": 'center',
              "dataField": 'critDesc',
              "caption":   lang.CRITERIA_DESC,
          },
          {
				"id":	'critAssetUsageEntryGrid21',
              "alignment": 'center',
              "dataField": 'assetsRecorded',
              "caption":   lang.ASSETS_RECORDED,
              "dataType":  'number',
          },
          {
				"id":	'critAssetUsageEntryGrid22',
              "alignment":          'center',
              "dataField":          'toolNumbersRequired',
              "caption":            lang.REQUIRE_TOOL_NUMBER_ENTRY,
              "dataType":           'boolean',
              "calculateCellValue": function (data) {
                  let cellvalue = (data.toolNumbersRequired == 'T' || data.toolNumbersRequired == true) ? true : false;
                  return cellvalue;
              },
              "setCellValue": function (rowData, value, currentRowData) {
                  var newValue = (value == true ? 'T' : 'F');
                  this.defaultSetCellValue(rowData, newValue, currentRowData);
              }
          },
          {
              "alignment": 'center',
              "dataField": 'minimumNumberToolsRequired',
              "caption":   lang.MINIMUM_ASSET_COUNT_REQUIRED,
              "dataType":  'number',
          } ];
      return columns;
  }
    getCurrentDBTime(): Observable<CurrentDateResponseDTO> {
        return this.angularDataService.getCurrentDBTime();
    }
}
