import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import BaseComponentController from '../../baseComponent.controller';
import { DataSegmentDomain } from './dataSegment.domain';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';

export interface DataSegmentQueryParams {
    segmentName?: string;
    defaultSegmentLabel?: string;
    segmentTypeId?: string;
    appliesToOperation?: boolean;
    appliesToAM?: boolean;
    appliesToDM?: boolean;
    appliesToGT?: boolean;
    appliesToSN?: boolean;
    appliesToCA?: boolean;
    appliesToNC?: boolean;
    appliesToRI?: boolean;
    appliesToIP?: boolean;
    appliesToCH?: boolean;
    appliesToSR?: boolean;
    appliesToAPQ?: boolean;
    appliesToRSK?: boolean;
    appliesToFME?: boolean;
    appliesToCM?: boolean;
    appliesToFleetManagement?: boolean;
    dataCaptureLevel?: string;
    skipNavigation?: boolean;

    // Additional properties for complete compatibility
    forEventType?: string;
    forEventBusinessUnit?: string;
    machineCapable?: string;
    loadOptions?: { [key: string]: string };
    exportingData?: boolean;
}

export class DataSegmentCommonController extends BaseComponentController {
    navigationService: NavigationService;
    domain: DataSegmentDomain;
    dataSegmentService: any;
    userData: any;
    warningMessage: string;

    constructor(name: string, tipSharedService: TipSharedService, domain: DataSegmentDomain, protected router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
        this.domain = domain;
    }

    navToQuery(){
        this.navigate(['/app/datasegment/datasegmentquery']);
    }
    navToList(){
        this.navigate(['/app/datasegment/datasegmentlist']);
    }
    navToDetail(){
        this.navigate(['/app/datasegment/datasegmentdetail']);
    }


    loadDataSegmentList(params): void {
        if (this.domain.dataGrid && this.domain.dataGrid.getGridInstance() && !listNullOrEmpty(this.domain.dataGrid.getGridInstance().getCombinedFilter())) {
            let loadoption = {filter: this.domain.dataGrid.getGridInstance().getCombinedFilter()};
            params.loadOptions = this.domain.dataGrid.extractValidLoadOptionsAsPlainObject(loadoption);
        }
        if (params) {
            this.setupCustomStoreForQuery(params);
        }
    }

    async performQueryForCustomStore(queryParams: any): Promise<any> {
        let elementType = "";
        if (queryParams.segmentTypeId) {
            elementType = queryParams.segmentTypeId == "datetimewithstamp" ? 'datetime' : queryParams.segmentTypeId;
        }

        // Helper function to convert boolean to T/F string
        const boolToTF = (value: boolean | undefined): string | undefined => {
            return value === true ? "T" : (value === false ? 'F' : value as any);
        };

        let params: any = {
            // Core properties
            "label":                    queryParams.segmentName,
            "defaultSegmentLabel":      queryParams.defaultSegmentLabel,
            "elementType":              elementType,
            "businessUnit":             this.userData.businessUnit,

            // AppliesTo flags
            "appliesToOperation":       boolToTF(queryParams.appliesToOperation),
            "appliesToAM":              boolToTF(queryParams.appliesToAM),
            "appliesToDM":              boolToTF(queryParams.appliesToDM),
            "appliesToGT":              boolToTF(queryParams.appliesToGT),
            "appliesToSN":              boolToTF(queryParams.appliesToSN),
            "appliesToCA":              boolToTF(queryParams.appliesToCA),
            "appliesToNC":              boolToTF(queryParams.appliesToNC),
            "appliesToRI":              boolToTF(queryParams.appliesToRI),
            "appliesToIP":              boolToTF(queryParams.appliesToIP),
            "appliesToCH":              boolToTF(queryParams.appliesToCH),
            "appliesToSR":              boolToTF(queryParams.appliesToSR),
            "appliesToAPQ":             boolToTF(queryParams.appliesToAPQ),
            "appliesToRSK":             boolToTF(queryParams.appliesToRSK),
            "appliesToFME":             boolToTF(queryParams.appliesToFME),
            "appliesToCM":              boolToTF(queryParams.appliesToCM),
            "appliesToFleetManagement": boolToTF(queryParams.appliesToFleetManagement),

            // Event properties
            "forEventType":             queryParams.forEventType,
            "forEventBusinessUnit":     queryParams.forEventBusinessUnit,

            // Data segment specific properties
            "dataCaptureLevel":         queryParams.dataCaptureLevel,
            "isFromDataSegmentQuery":   true,
            "machineCapable":           queryParams.machineCapable,

            // Status and query properties
            "RStatus":                  this.domain.active == true ? "A" : "I",
            "rStatus":                  this.domain.active == true ? "A" : "I", // Both RStatus and rStatus for compatibility
            "queryLbu":                 this.domain.usingChildren,
            "allowQueryLbu":            this.domain.usingChildren ? "T" : "F",

            // Pagination and load options
            "loadOptions":              queryParams.loadOptions,
            "exportingData":            queryParams.exportingData || false,
            "skipRows":                 undefined,
            "takeRows":                 undefined,
            "requireTotalCount":        true,
        };

        try {
            const data: any = await firstValueFrom(this.dataSegmentService.findCustomElementsPagination(params));

            if (data.message) {
                this.warningMessage = data.message;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return {
                    data: [],
                    totalCount: 0
                };
            } else {
                let customElements = data.customElements || [];
                if (!params.exportingData) {
                    this.dataSegmentService.updateElementType(customElements);
                    this.domain.dataSegmentGridData = customElements;

                    const currentPageIndex = this.domain.dataGrid.getGridInstance().pageIndex();
                    this.domain.gridStateInfo.pageData.set(currentPageIndex, customElements);
                    this.domain.dataGrid.updateSelectedRowIndex(currentPageIndex);
                }

                return {
                    data: customElements,
                    totalCount: data.totalCount ?? 0
                };
            }
        } catch (error) {
            this.tipSharedService.messageDialogBoxService.show(error, this.enums.MESSAGE_DIALOG_BOX.OK);
            return {
                data: [],
                totalCount: 0
            };
        }
    }

    setupCustomStoreForQuery(params) {
        this.domain.dsListGridCustomStore = this.domain.dataGrid.setupCustomStoreForQuery(this.domain['ROW_KEY'], params, (params) => {
            // Convert array parameters to object format
            const queryParams = {
                segmentName: params[0],
                defaultSegmentLabel: params[1],
                segmentTypeId: params[2],
                appliesToOperation: params[3],
                appliesToAM: params[4],
                appliesToDM: params[5],
                appliesToGT: params[6],
                appliesToSN: params[7],
                appliesToCA: params[8],
                appliesToNC: params[9],
                appliesToRI: params[10],
                appliesToIP: params[11],
                appliesToCH: params[12],
                appliesToSR: params[13],
                appliesToAPQ: params[14],
                appliesToRSK: params[15],
                appliesToFME: params[16],
                appliesToCM: params[17],
                appliesToFleetManagement: params[18],
                dataCaptureLevel: params[19],
                navigateToList: params[20] !== undefined ? params[20] : false,
                loadOptions: params.loadOptions,
                exportingData: params.exportingData,
                requireTotalCount: params.requireTotalCount
            };

            return this.performQueryForCustomStore(queryParams);
        });
    }

    /**
     * Helper method to create DataSegmentQueryParams object from current form values
     * This makes it easier for developers to call performQueryForCustomStore directly
     */
    createQueryParams(overrides: Partial<DataSegmentQueryParams> = {}): DataSegmentQueryParams {
        return {
            segmentName: null,
            defaultSegmentLabel: null,
            segmentTypeId: "",
            appliesToOperation: undefined,
            appliesToAM: undefined,
            appliesToDM: undefined,
            appliesToGT: undefined,
            appliesToSN: undefined,
            appliesToCA: undefined,
            appliesToNC: undefined,
            appliesToRI: undefined,
            appliesToIP: undefined,
            appliesToCH: undefined,
            appliesToSR: undefined,
            appliesToAPQ: undefined,
            appliesToRSK: undefined,
            appliesToFME: undefined,
            appliesToCM: undefined,
            appliesToFleetManagement: undefined,
            dataCaptureLevel: "",
            skipNavigation: false,

            // Additional properties
            forEventType: undefined,
            forEventBusinessUnit: undefined,
            machineCapable: undefined,
            loadOptions: undefined,
            exportingData: false,

            ...overrides
        };
    }

    setRecord(record: any) {
        if (record) {
            this.domain.currentSelectedDataSegment = record;
            let segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
            let segmentType = segmentTypeList.find( x => x.id === record.elementType );
            this.domain.elementType = segmentType ? segmentType.name : record.elementType;
            this.domain.label = record.label;
            this.domain.dispatchEvent('SEGMENT_RECORD_CHANGED');
        }
    }
}
