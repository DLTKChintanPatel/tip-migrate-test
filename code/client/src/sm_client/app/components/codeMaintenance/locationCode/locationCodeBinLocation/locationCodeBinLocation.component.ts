import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { LocationCodeBinLocationService } from './locationCodeBinLocation.service';
import { LocationCodeDomain } from '../locationCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import * as lodash from 'lodash';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { BinLocationFindFormComponent, BinLocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/binLocationFindForm/binLocationFindForm.component';
import { LocCodeBinRelDTO } from 'src/sm_client/app/common/dataservice/dto/locCodeBinRelDTO.model';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { LocCodeBinRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/locCodeBinRelSaveRequestDTO.model';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { LocCodeBinRelListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/locCodeBinRelListRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'location-code-bin-location',
    templateUrl: './locationCodeBinLocation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxTextBoxModule,
        GridComponent,
        BinLocationFindFormComponent,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class LocationCodeBinLocation extends BaseComponentController implements OnInit, OnDestroy {
    locationCodeBinLocationService: LocationCodeBinLocationService;
    angularDataService: AngularDataService;
    domain: LocationCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    readOnly: boolean;
    gridListContainer: string;
    gridListGenericName: string;
    screenIsViewOnly: boolean;
    locationCodeBinLocationListData: LocCodeBinRelDTO[];
    originalBinRelationData: LocCodeBinRelDTO[];
    binKey: LocCodeBinRelDTO;
    selectedRelation: LocCodeBinRelDTO;
    gridListHelper: GridHelper;
    gridListConfig: TipGridConfig<LocCodeBinRelDTO>;
    relationDataEdited: boolean;
    
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(BinLocationFindFormComponent) binLocationFindFormComponent: BinLocationFindFormComponent;

    constructor(locationCodeBinLocationService: LocationCodeBinLocationService, angularDataService: AngularDataService,
        locationCodeDomain: LocationCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("locationCodeBinLocation", angularDataService, navigationService, locationCodeDomain, tipSharedService, router);

        this.locationCodeBinLocationService = locationCodeBinLocationService;
        this.domain = locationCodeDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.selectedRelation = {};
        this.setRelationDataEdit(false);
        this.screenIsViewOnly = false;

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
        this.gridListHelper = new GridHelper(this.angularDataService, this.gridListContainer, 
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
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();
            let keys = e.component.getSelectedRowKeys();
            let lastSelectedRow = this.selectedRelation;
            if (!this.locationCodeBinLocationListData || this.locationCodeBinLocationListData.length == 0) {
                this.selectedRelation = {};
            } 
            else if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes([0]);
                this.selectedRelation = dataGrid.getKeyByRowIndex(0);
            }
             else if (lastSelectedRow) {
                dataGrid.selectRows([this.selectedRelation], false);
            }

            // if ( keys && keys.length > 0 ) {
            //     dataGrid.selectRows( keys[0], false );
            // } else {
            //     e.component.selectRowsByIndexes([0]);
            // }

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
                let index = this.locationCodeBinLocationListData.indexOf(e.data);
                e.component.selectRowsByIndexes([index]);
            }
            if ((e.data && e.data.businessUnit != this.userData.businessUnit) || this.screenIsViewOnly) {
                e.component.columnOption("binLocationCode", "allowEditing", false);
            } else {
                e.component.columnOption("binLocationCode", "allowEditing", true);
            }
        };

        gridConfig.onEditingStart = ( e ) => {
            let index = this.locationCodeBinLocationListData.indexOf( e.data );
            if (this.relationDataEdited == true && index != this.locationCodeBinLocationListData.indexOf( this.selectedRelation )) {
                e.cancel = true;
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            if (!this.relationDataEdited) {
                let key = e.selectedRowKeys.length > 0 ? e.selectedRowKeys[0] : null;
                this.selectedRelation = key;
            } else {
                e.component.selectRowsByIndexes( [this.locationCodeBinLocationListData.indexOf(this.selectedRelation)] );
            }
        };
        
        return gridConfig;
    }

    loadLocationCodeBinLocationList () {

        if ( !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.RStatus == "I" || (this.userData.businessUnit == this.userData.masterBusinessUnit && this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit) ||  this.domain.viewOnly ) {
            this.screenIsViewOnly = true;
        }

        this.gridListConfig = this.getListGridConfigs();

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
            if (this.checkDuplicateRecord()<= 1) {
                this.locationCodeBinLocationService.saveUpdateLocationCodeBinLocation(params).subscribe(data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                        
                    } else {
                        this.locationCodeBinLocationListData = data.locToBinLocRel;
                        this.originalBinRelationData = lodash.cloneDeep(this.locationCodeBinLocationListData);
                        this.selectedRelation = {};
                        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                        this.setRelationDataEdit(false)
                    }
                });
            } else {
                let warningMessage = this.vari[0].DUPLICATE_BIN_LOCATION;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
             }
        }
    }

    checkDuplicateRecord(): number {
        let repeatCount = 0;
        for (let i = 0; i < this.locationCodeBinLocationListData.length; i++) {
            if (lodash.toUpper(this.locationCodeBinLocationListData[i].binLocationCode.trim()) == lodash.toUpper(this.selectedRelation.binLocationCode.trim())) {
                repeatCount++;
            }
        }
        return repeatCount;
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
                    this.selectedRelation = {};
                    this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                }
            });
        }
    }

    // isDisabledBinLocationFileld() {
    // (!(this.domain.viewOnly || this.domain.currentSelectedRecord.RStatus == 'I' || (this.currentSelectedRecord && this.currentSelectedRecord.businessUnit !== this.userData.businessUnit) || (this.domain.recordEdited && options.rowIndex != selectedRelationIndex)))

    // }

    cancelData() {
        this.locationCodeBinLocationListData = lodash.cloneDeep(this.originalBinRelationData);
        this.selectedRelation = {};
        this.dataGrid.getGridInstance().refresh();
        this.setRelationDataEdit(false);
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

    isSaveDeleteButtonDisable() {
        return !this.relationDataEdited || !this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.locateCode || this.domain.viewOnly || this.domain.currentSelectedRecord.RStatus == 'I';
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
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
