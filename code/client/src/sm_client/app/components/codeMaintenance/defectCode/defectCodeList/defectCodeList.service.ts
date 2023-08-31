// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class DefectCodeListService {
    constructor() {
    }

    getListGridColumns(lang: any, self: any) {
      let columns : Array<TipGridColumn> = [
          {
				"id":	'defectCodeListGrid1',
              "alignment": 'center',
              "dataField": 'defectCode',
              "caption":   lang.DEFECT_CODE
          },
          {
				"id":	'defectCodeListGrid2',
              "alignment": 'center',
              "dataField": 'defLongDesc',
              "caption":   lang.DESCRIPTION
          },
          {
				"id":	'defectCodeListGrid3',
              "alignment": 'center',
              "dataField": 'businessUnit',
              "caption":   lang.BUSINESS_UNIT
          },
          {
				"id":	'defectCodeListGrid4',
              "alignment":          'center',
              "dataField":          'appliesToSn',
              "caption":            lang.APPLIES_TO_SN,
              "dataType":           'boolean',
              "calculateCellValue": function (data) {
                  let cellvalue = (data.appliesToSn == 'T' || data.appliesToSn == true) ? true : false;
                  return cellvalue;
              },
          },
          // {
          //     "alignment":          'center',
          //     "dataField":          'appliesToSpr',
          //     "caption":            lang.APPLIES_TO_SPR,
          //     "dataType":           'boolean',
          //     "calculateCellValue": function (data) {
          //         let cellvalue = (data.appliesToSpr == 'T' || data.appliesToSpr == true) ? true : false;
          //         return cellvalue;
          //     },
          // },
          {
              "alignment":          'center',
              "dataField":          'appliesToCh',
              "caption":            lang.APPLIES_TO_CH,
              "dataType":           'boolean',
              "calculateCellValue": function (data) {
                  let cellvalue = (data.appliesToCh == 'T' || data.appliesToCh == true) ? true : false;
                  return cellvalue;
              },
          },
          {
              "alignment":          'center',
              "dataField":          'appliesToNc',
              "caption":            lang.APPLIES_TO_NC,
              "dataType":           'boolean',
              "calculateCellValue": function (data) {
                  let cellvalue = (data.appliesToNc == 'T' || data.appliesToNc == true) ? true : false;
                  return cellvalue;
              },
          },
          {
              "alignment":          'center',
              "dataField":          'appliesToFracas',
              "caption":            lang.APPLIES_TO_CA,
              "dataType":           'boolean',
              "calculateCellValue": function (data) {
                  let cellvalue = (data.appliesToFracas == 'T' || data.appliesToFracas == true) ? true : false;
                  return cellvalue;
              },
          },
          {
              "alignment":          'center',
              "dataField":          'appliesToIp',
              "caption":            lang.APPLIES_TO_IP,
              "dataType":           'boolean',
              "calculateCellValue": function (data) {
                  let cellvalue = (data.appliesToIp == 'T' || data.appliesToIp == true) ? true : false;
                  return cellvalue;
              },
          },
          {
              "alignment":          'center',
              "dataField":          'appliesToMtbfReporting',
              "caption":            lang.APPLIES_TO_MTBF_REPORTING,
              "dataType":           'boolean',
              "calculateCellValue": function (data) {
                  let cellvalue = (data.appliesToMtbfReporting == 'T' || data.appliesToMtbfReporting == true) ? true : false;
                  return cellvalue;
              },
          },
          {
              "alignment":          'center',
              "dataField":          'excludeFromDpm',
              "caption":            lang.EXCLUDE_THIS_DEFECT_FROM_CALCULATIONS,
              "dataType":           'boolean',
              "calculateCellValue": function (data) {
                  let cellvalue = (data.excludeFromDpm == 'T' || data.excludeFromDpm == true) ? true : false;
                  return cellvalue;
              },
              "width": 168,
          },
          {
              "alignment":          'center',
              "dataField":          'forceFailChain',
              "caption":            lang.FORCE_CREATION_OF_FAILURE_CHAIN_TRANSACTION,
              "dataType":           'boolean',
              "calculateCellValue": function (data) {
                  let cellvalue = (data.forceFailChain == 'T' || data.forceFailChain == true) ? true : false;
                  return cellvalue;
              },
              "width": 183,
          },
          {
              "alignment":          'center',
              "dataField":          'forceNcCreation',
              "caption":            lang.FORCE_NC_CREATION,
              "dataType":           'boolean',
              "calculateCellValue": function (data) {
                  let cellvalue = (data.forceNcCreation == 'T' || data.forceNcCreation == true) ? true : false;
                  return cellvalue;
              },
          },
          {
              "alignment":          'center',
              "dataField":          'useForExcessiveDelidding',
              "caption":            lang.DEFECT_TOWARDS_EXCESSIVE_DELIDDING,
              "dataType":           'boolean',
              "calculateCellValue": function (data) {
                  let cellvalue = (data.useForExcessiveDelidding == 'T' || data.useForExcessiveDelidding == true) ? true : false;
                  return cellvalue;
              },
              "width": 227,
          },
          {
              "alignment":          'center',
              "dataField":          'useForExcessiveRework',
              "caption":            lang.DEFECT_TOWARDS_EXCESSIVE_REWORK,
              "dataType":           'boolean',
              "calculateCellValue": function (data) {
                  let cellvalue = (data.useForExcessiveRework == 'T' || data.useForExcessiveRework == true) ? true : false;
                  return cellvalue;
              },
              "width": 228,
          },
          {
              "alignment":          'center',
              "dataField":          'forceCompDetails',
              "caption":            lang.FORCE_ENTRY_OF_COMPONENT_PARTS_FOR_DEFECTS,
              "dataType":           'boolean',
              "calculateCellValue": function (data) {
                  let cellvalue = (data.forceCompDetails == 'T' || data.forceCompDetails == true) ? true : false;
                  return cellvalue;
              },
              "width": 308,
          },
          {
              "alignment":          'center',
              "dataField":          'componentDefect',
              "caption":            lang.COMPONENT,
              "dataType":           'boolean',
              "calculateCellValue": function (data) {
                  let cellvalue = (data.componentDefect == 'T' || data.componentDefect == true) ? true : false;
                  return cellvalue;
              },
          },
          {
              "alignment":          'center',
              "dataField":          'assembly',
              "caption":            lang.ASSEMBLY,
              "dataType":           'boolean',
              "calculateCellValue": function (data) {
                  let cellvalue = (data.assembly == 'T' || data.assembly == true) ? true : false;
                  return cellvalue;
              },
          },
          {
              "alignment":          'center',
              "dataField":          'operErrorDefect',
              "caption":            lang.OPERATOR,
              "dataType":           'boolean',
              "calculateCellValue": function (data) {
                  let cellvalue = (data.operErrorDefect == 'T' || data.operErrorDefect == true) ? true : false;
                  return cellvalue;
              },
          },
          {
              "alignment": 'center',
              "dataField": 'revisedBy',
              "caption":   lang.REVISED_BY
          },
          {
              "alignment": 'center',
              "dataType":  'date',
              "dataField": 'dateRevised',
              "format":    'MM/dd/yyyy HH:mm:ss',
              "caption":   lang.DATE_REVISED
          }
      ];
      if (!self.userData.licenseInfo.fleetManagement) {
          let index = columns.findIndex((column: any) => column.dataField == 'appliesToMtbfReporting');
          columns.splice(index, 1);
      }
      return columns;
  }
}