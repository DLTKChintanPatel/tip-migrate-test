// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { LocationCodeBinLocationService } from './locationCodeBinLocation.service';
import { LocationCodeDomain } from '../locationCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import $log from 'hlog';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import lodash from 'lodash';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { BinLocationFindFormComponent, BinLocationFindFormEvent } from '../../../common/findFormAngular/binLocationFindForm/binLocationFindForm.component';
import { LocCodeBinRelDTO } from 'src/sm_client/app/common/dataservice/dto/locCodeBinRelDTO.model';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { LocCodeBinRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/locCodeBinRelSaveRequestDTO.model';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { LocCodeBinRelListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/locCodeBinRelListRequestDTO.model';

@Component({
    selector: 'location-code-bin-location',
    templateUrl: './locationCodeBinLocation.html'
})
export class LocationCodeBinLocation extends BaseComponentController implements OnInit, OnDestroy {
    locationCodeBinLocationService: LocationCodeBinLocationService;
    dataService: DataService;
    domain: LocationCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    readOnly: boolean;
    gridListContainer: string;
    gridListGenericName: string;
    screenIsViewOnly: boolean;
    locationCodeBinLocationListData: LocCodeBinRelDTO[];
    originalBinRelationData: LocCodeBinRelDTO[];
    binKey: LocCodeBinRelDTO;
    selectedRelation: LocCodeBinRelDTO;
    newRelation: boolean;
    gridListHelper: GridHelper;
    gridListConfig: TipGridConfig<LocCodeBinRelDTO>;
    relationDataEdited: boolean;
    
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(BinLocationFindFormComponent) binLocationFindFormComponent: BinLocationFindFormComponent;

    constructor(locationCodeBinLocationService: LocationCodeBinLocationService, dataService: DataService,
        locationCodeDomain: LocationCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("locationCodeBinLocation", dataService, uiRouter, locationCodeDomain, tipSharedService);

        this.locationCodeBinLocationService = locationCodeBinLocationService;
        this.domain = locationCodeDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.selectedRelation = {};
        this.setRelationDataEdit(false);

        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.MD_LOCATION_CODE_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.MD_LOCATION_CODE_GRID_GENERIC_NAME;

    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.loadLocationCodeBinLocationList();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            this.cancelData();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.SAVE_CHANGES, () => {
            this.saveData();
        });

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

     ngAfterViewInit() {
        this.gridListHelper = new GridHelper(this.dataService, this.gridListContainer, 
            this.gridListGenericName, this.dataGrid.getGridInstance());
        
        this.loadLocationCodeBinLocationList();
    }
    
    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer);
        gridConfig.columns = this.locationCodeBinLocationService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();
            let keys = e.component.getSelectedRowKeys();
            let lastSelectedRow = this.selectedRelation;
            if (!this.locationCodeBinLocationListData || this.locationCodeBinLocationListData.length == 0) {
                this.selectedRelation = null;
            } else if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes([0]);
                this.selectedRelation = dataGrid.getKeyByRowIndex(0);
            } else if (lastSelectedRow) {
                dataGrid.selectRows([this.selectedRelation], false);
            }
            if ((this.selectedRelation && this.selectedRelation.businessUnit != this.userData.businessUnit) 
                || this.domain.isViewOnly() || !this.selectedRelation) {
                e.component.columnOption("binLocationCode", "allowEditing", false);
            } else {
                e.component.columnOption("binLocationCode", "allowEditing", true);
            }
        };

        gridConfig.onCellClick = (e) => {
            if (this.relationDataEdited == false) {
                this.selectedRelation = e.data;
            }
            if ((e.data && e.data.businessUnit != this.userData.businessUnit) || this.screenIsViewOnly) {
                e.component.columnOption("binLocationCode", "allowEditing", false);
            } else {
                e.component.columnOption("binLocationCode", "allowEditing", true);
            }
            if (this.domain.recordEdited == false) {
                let index = this.locationCodeBinLocationListData.indexOf(e.data);
                e.component.selectRowsByIndexes([index]);
            }
            
        };

        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            let index = this.locationCodeBinLocationListData.indexOf( e.data );
            if (this.domain.recordEdited == true && index != this.locationCodeBinLocationListData.indexOf( this.selectedRelation )) {
                e.cancel = true;
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (!this.domain.recordEdited) {
                let key = e.selectedRowKeys.length > 0 ? e.selectedRowKeys[0] : null;
                this.selectedRelation = key;
            } else {
                e.component.selectRowsByIndexes( [this.locationCodeBinLocationListData.indexOf(this.selectedRelation)] );
            }
        };
        
        return gridConfig;
    }

    loadLocationCodeBinLocationList () {

        this.gridListConfig = this.getListGridConfigs();

        this.screenIsViewOnly = false;
        if ( !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.RStatus == "I" || (this.userData.businessUnit == this.userData.masterBusinessUnit && this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit) ||  this.domain.viewOnly ) {
            this.screenIsViewOnly = true;
        }
        if ( this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.locateCode ) {
            let params: LocCodeBinRelListRequestDTO = {
                "locationCode": this.domain.currentSelectedRecord.locateCode,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
            };
            this.locationCodeBinLocationService.listLocationCodeBinLocations( params ).subscribe( data =>{
                if ( data.message ) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if ( data.locToBinLocRel ) {
                        this.locationCodeBinLocationListData = data.locToBinLocRel;
                    } else {
                        this.locationCodeBinLocationListData = [];
                    }
                    this.originalBinRelationData = lodash.cloneDeep( this.locationCodeBinLocationListData );
                }
            } );
        }
    }

    openBinLocationFindForm(rowIndex: number) {

        if(this.screenIsViewOnly) {
            return;
        }

        let binKey = this.dataGrid.getGridInstance().getKeyByRowIndex(rowIndex);
        if (!this.domain.recordEdited || binKey == this.selectedRelation) {
            this.binKey = binKey;
            this.binLocationFindFormComponent.showFindForm();
        }
    }

    binLocFindFormGridClickOK(selectedRow: BinLocationFindFormEvent) {

        if (selectedRow && selectedRow[0].binLocationCode) {
           this.selectedRelation.binLocationCode = selectedRow[0].binLocationCode;
           this.setRelationDataEdit(true);
        }
    }

    onBinLocationValueChanged(e: ValueChangedEvent, options) {
		options.data.binLocationCode = lodash.toUpper(e.value);
        this.setRelationDataEdit(true);
	}

    createNewRelation () {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.locateCode) {
            let entry = {
                "locateCode":      this.domain.currentSelectedRecord.locateCode,
                "binLocationCode": '',
                "businessUnit":    this.userData.businessUnit,
            };
            this.locationCodeBinLocationListData.push(entry);
            this.selectedRelation = entry;
            this.setRelationDataEdit(true);
            this.newRelation = true;
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
            this.dataGrid.getGridInstance().refresh();
        }
    }

    saveData () {
        if ( this.domain.recordEdited ) {
            let params: LocCodeBinRelSaveRequestDTO =  {
                "isDeleting":     false,
                "locationCode":   this.domain.currentSelectedRecord,
                "locToBinLocRel": [this.selectedRelation],
                "businessUnit":   this.userData.businessUnit
            };
            let repeatCount = 0;
            for (var i = 0; i < this.locationCodeBinLocationListData.length; i++) {
                if (this.locationCodeBinLocationListData[i].binLocationCode.trim().toUpperCase() == this.selectedRelation.binLocationCode.trim().toUpperCase()) {
                    repeatCount++;
                }
            }
            if (repeatCount <= 1) {
                this.locationCodeBinLocationService.saveUpdateLocationCodeBinLocation(params).subscribe(data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                        
                    } else {
                        this.locationCodeBinLocationListData = data.locToBinLocRel;
                        this.originalBinRelationData = lodash.cloneDeep(this.locationCodeBinLocationListData);
                        this.setRelationDataEdit(false);
                        this.newRelation = false;
                        this.selectedRelation = {};
                        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                    }
                });
            } else {
                let warningMessage = this.vari[0].DUPLICATE_BIN_LOCATION;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
             }
        }
    }

    triggerDelete() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if(response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        if (this.selectedRelation && this.selectedRelation.binLocationCode) {
            let locList = [];
            locList.push(this.selectedRelation);
            let params: LocCodeBinRelSaveRequestDTO = {
                "isDeleting":     true,
                "locationCode":   this.domain.currentSelectedRecord,
                "locToBinLocRel": locList,
                "businessUnit":   this.userData.businessUnit
            };
            this.locationCodeBinLocationService.saveUpdateLocationCodeBinLocation(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.locationCodeBinLocationListData = data.locToBinLocRel;
                    this.originalBinRelationData = lodash.cloneDeep(this.locationCodeBinLocationListData);
                    this.domain.setRecordEdited(true);
                    this.selectedRelation = {};
                    this.newRelation = false;
                    this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                }
            });
        }
    }

    cancelData() {
        this.cancelRelationData();
    }

    cancelRelationData () {
        this.locationCodeBinLocationListData = lodash.cloneDeep(this.originalBinRelationData);
        this.selectedRelation = {};
        this.newRelation = false;
        this.setRelationDataEdit(false);
        this.dataGrid.getGridInstance().refresh();
    }

    setRelationDataEdit(flag: boolean) {
        this.domain.recordEdited = flag;
        this.relationDataEdited = flag;
    }

    isNewButtonDisable() {
      return  this.relationDataEdited || this.screenIsViewOnly;
    }

    isDeleteButtonDisable() {
        return isObjectNullOrEmpty(this.selectedRelation) || this.relationDataEdited || this.screenIsViewOnly;
    }

    isSaveButtonDisable() {
        return !this.relationDataEdited || !this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.locateCode || this.domain.viewOnly || this.domain.currentSelectedRecord.RStatus == 'I';
    }

    isCancelButtonDisable() {
        return !this.relationDataEdited || !this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.locateCode || this.domain.viewOnly || this.domain.currentSelectedRecord.RStatus == 'I';
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.relationDataEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }



   
}
