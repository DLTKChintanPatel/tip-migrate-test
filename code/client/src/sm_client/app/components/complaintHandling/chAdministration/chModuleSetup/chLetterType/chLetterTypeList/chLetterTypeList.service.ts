import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class ChLetterTypeListService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getChLetterTypeList(params: BaseRequestDTO) {
        return this.angularDataService.getChLetterTypeList(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [ 
        {
				"id":	'chLetterTypeListGrid1',
            "alignment": 'center',
            "dataField": 'chLetterType',
            "caption":   lang['LETTER_SETUP_TYPE']
        },
        {
				"id":	'chLetterTypeListGrid2',
            "alignment": 'center',
            "dataField": 'chLetterTypeOrder',
            "caption":   lang['LETTER_SETUP_ORDER']
        },
        {
				"id":	'chLetterTypeListGrid3',
            "alignment": 'center',
            "dataField": 'dfltLinesHeader',
            "caption":   lang['CH_BLANK_LINES_IN_HEADER']
        },
        {
				"id":	'chLetterTypeListGrid4',
            "alignment": 'center',
            "dataField": 'dfltLinesFooter',
            "caption":   lang['CH_BLANK_LINES_IN_FOOTER']
        },
        {
				"id":	'chLetterTypeListGrid5',
            "alignment":          'center',
            "dataField":          'showAddress',
            "caption":            lang['SHOW_ADDRESS'],
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showAddress');
            }
        },
        {
            "alignment":          'center',
            "dataField":          'showReportedBy',
            "caption":            lang['SHOW_REPORTED_BY'],
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showReportedBy');
            }
        },
        {
            "alignment":          'center',
            "dataField":          'showCustomerName',
            "caption":            lang['SHOW_CUSTOMER_NAME'],
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showCustomerName');
            }
        },
        {
            "alignment":          'center',
            "dataField":          'showSalutation',
            "caption":            lang['CH_SHOW_SALUTATION'],
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showSalutation');
            }
        },
        {
            "alignment": 'center',
            "dataField": 'salutation',
            "caption":   lang['SALUTATION']
        },
        {
            "alignment":          'center',
            "dataField":          'showIncident',
            "caption":            lang['SHOW_INCIDENT'],
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showIncident');
            }
        },
        {
            "alignment":          'center',
            "dataField":          'showIntroduction',
            "caption":            lang['CH_SHOW_INTRODUCTION'],
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showIntroduction');
            }
        },
        {
            "alignment":          'center',
            "dataField":          'showComplimentaryClose',
            "caption":            lang['CH_SHOW_COMPLIMENTARY_CLOSE'],
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showComplimentaryClose');
            }
        },
        {
            "alignment": 'center',
            "dataField": 'complimentaryClose',
            "caption":   lang['COMPLIMENTARY_CLOSE']
        },
        {
            "alignment":          'center',
            "dataField":          'showAuthor',
            "caption":            lang['CH_SHOW_AUTHOR'],
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showAuthor');
            }
        },
        {
            "alignment": 'center',
            "dataField": 'author',
            "caption":   lang['AUTHOR']
        },
        {
            "alignment":          'center',
            "dataField":          'showAuthorTitle',
            "caption":            lang['SHOW_AUTHORS_TITLE'],
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showAuthorTitle');
            }
        },
        {
            "alignment": 'center',
            "dataField": 'authorTitle',
            "caption":   lang['AUTHORS_TITLE']
        },
        {
            "alignment":          'center',
            "dataField":          'showSignature',
            "caption":            lang['SHOW_SIGNATURE'],
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showSignature');
            }
        },
        {
            "alignment":          'center',
            "dataField":          'showInvestigationSummary',
            "caption":            lang['SHOW_INVESTIGATION_SUMMARY'],
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showInvestigationSummary');
            }
        },
        {
            "alignment":          'center',
            "dataField":          'showClosing',
            "caption":            lang['SHOW_CLOSING'],
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showClosing');
            }
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT']
        },
        ];

        return columns;
    }

    booleanToString(data, property) {
        if (!data) return 'F';
        if (data[property] == 'T' || data[property] == 'F') return data[property];
        return data[property] ? 'T' : 'F';
    }
}