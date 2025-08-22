// LINT_TAG 354A76D61C5897C6CDF234A34A499AE6D7BB846473988D9223D67C2BB095967E
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { LocalizationService } from 'src/sm_client/app/common/localizationService/localizationService';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { IpTypeSaveDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipTypeSaveDeleteRequestDTO.model';
import { IpType } from 'src/sm_client/app/common/dataservice/domain/ipType.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { BasicDropdownElement } from 'src/sm_client/app/types/tipBasicTypes';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type IpTypeDomainEventTypes =
    'RECORD_CHANGED' |
    'CANCEL_DATA' |
    'NC_SHOW_HISTORY_CHANGED' |
    'UI_CONFIG_LANGUAGE_CHANGED' |
    'SAVE_CONFIGURATION' |
    'PREVENT_ADDING_EMPTY_INSPECTION_TYPE' |
    'RECORD_CHANGED_OR_SAVED_OR_CANCELED' |
    'RECORD_CHANGED_CHILD' |
    'IP_SHOW_HISTORY_CHANGED';

@Injectable({
    providedIn: 'root',
  })
export class IpTypeParamsDomain extends EventQueueService<IpTypeDomainEventTypes, any> implements DomainInterface {

    businessUnit: string;
    useHistory: boolean | null;

    accessType: string;
    screenIsViewOnly: boolean;
    createNewDisable: boolean;
    deleteDisable: boolean;
    savingRecord: boolean;
    saveDataDisable: boolean;
    isReactivating: boolean;
    dataChanged: boolean;
    showIpTypeHistory: boolean;
    allowIpTypeValidation: boolean;
    localizationService: LocalizationService;
    currentIpTypeParamsRecordIndex: number;
    criteriaStatusList: string[];
    currentRecordReportMemoFetched: boolean;
    currentRecordCommentMemoFetched: boolean;
    allAttachmentBarSettings: TipAttachmentSettings[];
    allAttachmentBars: TipAttachmentBarComponent[];

    saveDataWarningModalActive: boolean;
    ipType : IpTypeSaveDeleteRequestDTO;

    gridSettings: any;
    dataGrid: GridComponent;
    ipTypeParamsGridDataSource: TipGridDataSource<any>;
    ipTypeParamsGridData: IpType[];
    currentGridResults: IpType[];
    selectedListRow: IpType;
    originalRecord: IpType;

    messageTypeArray: BasicDropdownElement[];
    validateOptions: BasicDropdownElement[];
    buIndependent: boolean;
    savedCurrentIpTypeParamsRecordIndex: number;
    savedSelectedListRow: IpType;
    savedCurrentGridResults: IpType[];
    savedIpTypeParamsGridData: IpType[];
    savedGridSettings: any;

    constructor () {
        super();
        this.saveDataDisable = true;
        this.dataChanged = false;
        this.showIpTypeHistory = false;

        this.ipTypeParamsGridData = [];
        this.selectedListRow = {};
        this.originalRecord = {};
        this.currentIpTypeParamsRecordIndex = 0;
        this.currentGridResults = [];
        this.criteriaStatusList = [];
        this.currentRecordReportMemoFetched = false;
        this.currentRecordCommentMemoFetched = false;
        this.allAttachmentBarSettings = [];
        this.allAttachmentBars = [];
        
        this.saveDataWarningModalActive = false;
        this.gridSettings = {};
        this.allowIpTypeValidation = false;

        // Initialize Only
        this.messageTypeArray = [];
        this.validateOptions = [];

        this.buIndependent = false;
    }

    clear () {
        this.ipTypeParamsGridData = [];
        this.selectedListRow = {};
        this.originalRecord = {};
        this.currentIpTypeParamsRecordIndex = 0;
        this.currentGridResults = [];
        this.allAttachmentBarSettings = [];
        this.allAttachmentBars = [];
        this.gridSettings = {};
        this.allowIpTypeValidation = false;
        this.savedCurrentIpTypeParamsRecordIndex = 0;
        this.savedSelectedListRow = {};
        this.savedIpTypeParamsGridData = [];
        this.savedCurrentGridResults = [];
        this.savedGridSettings = {};
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    isBuIndependent() {
        return this.buIndependent;
    }

    setScreenAccess() {
        let isEditable = true;
        if (!this.selectedListRow || this.accessType != 'E' || this.showIpTypeHistory || this.selectedListRow.rstatus != "A") {
            isEditable = false;
        }
        return isEditable;
    }

    removeHeadAndBodyTagsFromHTML ( memoText: string ) {
        let htmlText = memoText;
        // TODO: Fix hlog usage - $log.info( 'Original text :' + htmlText );
        let wrapped = $( "<div>" + htmlText + "</div>" );
        wrapped.find( "meta" ).remove();
        wrapped.find( "title" ).remove();
        memoText = wrapped.html();
        // TODO: Fix hlog usage - $log.info( 'Modified text with Head and Body removed :' + memoText );
        return memoText;
    }

    getSaveIpTypeReqDto() {
        this.selectedListRow.commentsText = this.removeHeadAndBodyTagsFromHTML( this.selectedListRow.commentsText );
        this.selectedListRow.reportHeaderCommentsText = this.removeHeadAndBodyTagsFromHTML( this.selectedListRow.reportHeaderCommentsText );
        this.selectedListRow.reportFooterCommentsText = this.removeHeadAndBodyTagsFromHTML( this.selectedListRow.reportFooterCommentsText );
        let params = {
            "ipTypeRecord":   this.selectedListRow,
            "businessUnit":   this.selectedListRow.businessUnit,
            "isCreating":     ( this.selectedListRow.ipTypePk != 0 && this.selectedListRow.ipTypePk > 0 ) ? false : true,
            "isUpdating":     this.selectedListRow.ipTypePk > 0 ? true : false,
            "isDeleting":     false,
            "isReactivating": false
        };
        return params;
    }

    // Being Called from IpInspect.controller
    saveIpTypeCallback( savedIpType: IpTypeSaveDeleteRequestDTO, newIpType: boolean ) {
        this.ipType = savedIpType;
        if ( !newIpType ) {
            this.currentGridResults[this.currentIpTypeParamsRecordIndex] = savedIpType;
        } else {
            this.ipTypeParamsGridData.push( savedIpType );
            this.currentIpTypeParamsRecordIndex = this.ipTypeParamsGridData.length - 1;
        }
        this.selectedListRow = savedIpType;
        this.originalRecord = lodash.cloneDeep(this.selectedListRow);
        this.dataChanged = false;
        this.saveDataDisable = true;
        this.isReactivating  = false;
        this.deleteDisable  = false;
    }

    refreshMapSource() {
        this.ipTypeParamsGridDataSource.refreshMapSource();
    }

    getOriginalGridData() {
        return this.ipTypeParamsGridData;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    getSelectedListRow() {
        return this.selectedListRow;
    }

    getCurrentRecordIndex() {
        return this.currentIpTypeParamsRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: IpType[]) {
        this.ipTypeParamsGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: IpType[]) {
        this.currentGridResults = currentGridResults;
    }

    setSelectedListRow(currentSelectedRecord: IpType) {
        this.originalRecord = lodash.cloneDeep(currentSelectedRecord);
        this.selectedListRow = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentIpTypeParamsRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting: any) {
        this.gridSettings = gridSetting;
    }

}
