// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CustomElementGetByPkDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetByPkDTO.model';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class DataSegmentListService {
    angularDataService: AngularDataService

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getCustomElementByPk(params: CustomElementGetByPkDTO) {
        return this.angularDataService.getCustomElementByPk(params).pipe(
            map(result => result.body)
        );
    }

    getSegmentTypeList(lang: Map<string, string>) {
        let levelTypes = [
            { "type": 'O', "name": lang['OPERATION'] },
            { "type": 'P', "name": lang['PIECE'] }
        ];
        return levelTypes;
    }

    getListGridColumns(lang: Map<string, string>, segmentTypeList: { id: string; name: string; }[], self: any) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'label',
                "caption":   lang['SEGMENT_NAME']
            },
            {
                "alignment":    'center',
                "dataField":    'elementType',
                "caption":      lang['SEGMENT_TYPE'],
                "cellTemplate": (container, options) => {
                    const cellElement = $(container);
                    let segmentType = segmentTypeList.find( x => x.id === options.data.elementType );
                    // container[0].innerText = segmentType ? segmentType.name : options.data.elementType;
                    cellElement[0].innerText = segmentType ? segmentType.name : options.data.elementType;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
            {
                "alignment":    'center',
                "dataField":    'dataCaptureLevel',
                "caption":      lang['DATA_CAPTURE_LEVEL'],
                "cellTemplate": (container, options) => {
                    const cellElement = $(container);
                    let segmentType = this.getSegmentTypeList(lang).find( x => x.type === options.data.dataCaptureLevel );
                    // container[0].innerText = segmentType ? segmentType.name : options.data.dataCaptureLevel;
                    cellElement[0].innerText = segmentType ? segmentType.name : options.data.dataCaptureLevel;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToOperation',
                "caption":            lang['APPLIES_TO_OPERATION'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToOperation == 'T' || data.appliesToOperation == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToAM',
                "caption":            lang['APPLIES_TO_AM'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToAM == 'T' || data.appliesToAM == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToFleetManagement',
                "caption":            lang['APPLIES_TO_FLEET_MANAGEMENT'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToFleetManagement == 'T' || data.appliesToFleetManagement == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToDM',
                "caption":            lang['APPLIES_TO_DM'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToDM == 'T' || data.appliesToDM == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToGT',
                "caption":            lang['APPLIES_TO_GT'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToGT == 'T' || data.appliesToGT == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToCA',
                "caption":            lang['APPLIES_TO_CA_NAME'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToCA == 'T' || data.appliesToCA == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNC',
                "caption":            lang['APPLIES_TO_NC_NAME'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToNC == 'T' || data.appliesToNC == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToRI',
                "caption":            lang['APPLIES_TO_RI'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToRI == 'T' || data.appliesToRI == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToIP',
                "caption":            lang['APPLIES_TO_IP'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToIP == 'T' || data.appliesToIP == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToCH',
                "caption":            lang['APPLIES_TO_CH'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToCH == 'T' || data.appliesToCH == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToSR',
                "caption":            lang['APPLIES_TO_SR'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToSR == 'T' || data.appliesToSR == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToAPQ',
                "caption":            lang['APPLIES_TO_APQ'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToAPQ == 'T' || data.appliesToAPQ == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToRSK',
                "caption":            lang['APPLIES_TO_RSK'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToRSK == 'T' || data.appliesToRSK == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToFME',
                "caption":            lang['APPLIES_TO_FME'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToFME == 'T' || data.appliesToFME == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToCM',
                "caption":            lang['APPLIES_TO_CM'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToCM == 'T' || data.appliesToCM == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToSN',
                "caption":            lang['APPLIES_TO_SN'],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToSN == 'T' || data.appliesToSN == true) ? true : false;
                    return cellvalue;
                }
            }
        ];
        if (!self.userData.licenseInfo.fleetManagement) {
            let index = columns.findIndex((column: any) => column.dataField == 'appliesToFleetManagement');
            columns.splice(index, 1);
        }
        return columns;
    }
}

