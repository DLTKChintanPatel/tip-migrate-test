import { UIRouter } from '@uirouter/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController from '../../baseComponent.controller';
import { DataSegmentDomain } from './dataSegment.domain';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';

export interface DataSegmentQueryParams {
    segmentName?: string;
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
    uiRouter: UIRouter;
    domain: DataSegmentDomain;
    dataSegmentService: any;
    userData: any;
    warningMessage: string;

    constructor(
        name: string,
        tipSharedService: TipSharedService,
        domain: DataSegmentDomain
    ) {
        super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, domain, tipSharedService);
        this.uiRouter = tipSharedService.uiRouter;
        this.domain = domain;
    }

    navToQuery(){
        this.uiRouter.stateService.go("app.datasegment.datasegmentquery");
    }
    navToList(){
        this.uiRouter.stateService.go("app.datasegment.datasegmentlist");
    }
    navToDetail(){
        this.uiRouter.stateService.go("app.datasegment.datasegmentdetail");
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
                this.dataSegmentService.updateElementType(customElements);
                this.domain.dataSegmentGridData = customElements;
                
                const currentPageIndex = this.domain.dataGrid.getGridInstance().pageIndex();
                this.domain.gridStateInfo.pageData.set(currentPageIndex, customElements);
                this.domain.dataGrid.updateSelectedRowIndex(currentPageIndex);
                this.domain.queryParams = null;

                if (customElements.length == 0) {
                    this.navToQuery()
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
                segmentTypeId: params[1],
                appliesToOperation: params[2],
                appliesToAM: params[3],
                appliesToDM: params[4],
                appliesToGT: params[5],
                appliesToSN: params[6],
                appliesToCA: params[7],
                appliesToNC: params[8],
                appliesToRI: params[9],
                appliesToIP: params[10],
                appliesToCH: params[11],
                appliesToSR: params[12],
                appliesToAPQ: params[13],
                appliesToRSK: params[14],
                appliesToFME: params[15],
                appliesToCM: params[16],
                appliesToFleetManagement: params[17],
                dataCaptureLevel: params[18],
                navigateToList: params[19] !== undefined ? params[19] : false,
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
