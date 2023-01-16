import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ImSetupDomain} from '../imSetup.domain';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import {ImSetupCommonController} from "../imSetupCommon.controller";
import {NotificationTemplateFindFormComponent} from "../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component";
import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import {LocationFindFormComponent} from "../../../common/findFormAngular/locationFindForm/locationFindForm.component";
import {TipGridConfig} from "../../../tipBasicComponents/grid/grid.types";
import {ValidationService} from "./validation.service";
import {GRID_CONTAINERS_GENERIC_NAMES} from "../../../common/enums-angular";
import {GridComponent} from "../../../tipBasicComponents/grid/grid.component";
import {GridHelper} from "../../../tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "../../../tipBasicComponents/grid/gridDataSource.util";
import {isNullOrEmptyZeroAsNotNull} from "../../../../utils/objectUtils";

@Component({
    selector: 'imsetup-validation',
    templateUrl: './validation.html'
})
export class Validation extends ImSetupCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: ImSetupDomain;
    validationService: ValidationService;

    olnvOptions = [ 'O', 'L', 'N', 'V' ];
    updatingIndex = -1;
    allSelectedLocation = [];
    gridContainer: string;
    genericName: string;
    gridConfig: TipGridConfig<string>;
    gridDataSource: TipGridDataSource<string>;
    gridHelper: GridHelper;
    excludeLocationDataGrid: GridComponent;
    selectMultipleLocation: boolean;


    notificationTemplateFindForm = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();
    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();

    @ViewChild(NotificationTemplateFindFormComponent) set notificationTemplateFindFormInit(e: NotificationTemplateFindFormComponent) {
        this.notificationTemplateFindForm.componentSetter(e);
    }
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(e: LocationFindFormComponent) {
        this.locationFindForm.componentSetter(e);
    }
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(validationService: ValidationService, imSetupDomain: ImSetupDomain, tipSharedService: TipSharedService) {
        super("validation", imSetupDomain, tipSharedService);

        this.domain = imSetupDomain;
        this.validationService = validationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.IM_SETUP_EXCLUDE_LOCATION_GRID_CONTAINER;
        this.genericName = GRID_CONTAINERS_GENERIC_NAMES.SM_LETTER_TYPE_LIST_GENERIC_NAME;
        this.domain.currentSelectedRecord.stockRoomLocationValidate = this.domain.currentSelectedRecord.stockRoomLocationValidate || "O";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setupGrid();
    }

    setupGrid() {
        this.excludeLocationDataGrid = this.dataGrid;
        this.gridHelper = new GridHelper(this.dataService, this.gridContainer, this.genericName, this.dataGrid.getGridInstance());
        this.getGridConfig();
    }


    getGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.validationService.getExcludedLocationGridColumns(this.vari[0]);
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        gridConfig.selection = {
            "mode": this.isFieldReadOnly() ? "none" : 'multiple'
        };
        gridConfig.groupPanel = {
            "visible": false
        };

        gridConfig.onSelectionChanged = (e) => {
            let dataGrid = this.dataGrid.getGridInstance();
            this.allSelectedLocation = dataGrid.getSelectedRowsData();
        };

        gridConfig.onCellClick = (e) => {
            if (this.isFieldReadOnly()) {
                e.component.columnOption("locateCode", "allowEditing", false);
            } else {
                e.component.columnOption("locateCode", "allowEditing", true);
            }
        };

        // let superCustomizeColumns = gridConfig.customizeColumns;
        // gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
        //     superCustomizeColumns(columns);
        //     if (refreshColumnOnly) {
        //         return;
        //     }
        //     $.each(columns, function (index, col) {
        //         if (col.dataField === 'locateCode') {
        //             col.cellTemplate = (container, options) => {
        //                 if (options.data.locateCode) {
        //                     container.append(`${options.data.locateCode} `);
        //                 } else {
        //                     container.append(`${""} `);
        //                 }
        //             };
        //             col.editCellTemplate = (cellElement, options) => {
        //                 $('<div>')
        //                     .appendTo(cellElement)
        //                     .dxTextBox({
        //                         "value":     options.data.locateCode,
        //                         "maxLength": 60,
        //                         "inputAttr": {
        //                             'style': "text-transform: uppercase"
        //                         },
        //                         "onValueChanged": (e) => {
        //
        //                         }
        //                     });
        //
        //             };
        //         }
        //     });
        // };

        return gridConfig;
    }

    onLocationCodeValueChanged(e: ValueChangedEvent) {
        let value = e.component.option('value').toUpperCase();
        let locateCodes = this.domain.excludedLocationGridData ? this.domain.excludedLocationGridData.map(row => row.locateCode) : [];
        if (isNullOrEmptyZeroAsNotNull(value)) {
            this.showWarningMessage(this.vari[0].PLEASE_ENTER_LOCATION_CODE);
        } else if (locateCodes.includes(value)) {
            this.showWarningMessage(this.vari[0].DUPLICATE_LOCATION_CODE);
        } else {
            //e.data.locateCode = value;
            // if (this.domain.isAddingNewLocateCode && e.rowIndex == this.domain.excludedLocationGridData.length - 1) {
            //     this.domain.isAddingNewLocateCode = false;
            // }
        }
    }

    deleteLocationCode() {
        this.allSelectedLocation.forEach(row => {
            let index = this.domain.excludedLocationGridData.findIndex(item => item === row);
            if (this.domain.isAddingNewLocateCode && index == this.domain.excludedLocationGridData.length - 1) {
                this.domain.isAddingNewLocateCode = false;
            }
            this.domain.excludedLocationGridData.splice(index, 1);
        });

        if (this.domain.excludedLocationGridData.length > 0) {
            this.selectRow(0);
        }
    }

    addLocationCode() {
        let newLocation = {
            "locateCode": null
        };
        this.domain.excludedLocationGridData.push(newLocation);
        this.domain.isAddingNewLocateCode = true;
        this.selectRow(this.domain.excludedLocationGridData.length - 1);
    }

    insertMultipleLocationCode() {
        this.selectMultipleLocation = true;
        let findFormParams = {};
        this.openLocationFindForm(findFormParams, this.selectMultipleLocation);
    }

    insertSingleLocationCode(index) {
        this.selectRow(index);
        this.selectMultipleLocation = false;
        this.updatingIndex = index;
        let findFormParams = {};
        this.openLocationFindForm(findFormParams, this.selectMultipleLocation);
    }

    openLocationFindForm(findFormParams, muttipleSelect) {
        this.locationFindForm.loadComponent().then(component => {
            component.showFindForm(findFormParams, muttipleSelect);
        });
    }

    locationFindFormGridClickOK(selectedRows) {
        let currentLocateCodes = this.domain.excludedLocationGridData.map(row => row.locateCode);
        let hasDuplicate = selectedRows.some(row => currentLocateCodes.includes(row.locateCode));

        if (hasDuplicate) {
            this.showWarningMessage(this.vari[0].DUPLICATE_LOCATION_CODE);
        } else if (this.selectMultipleLocation == false) {
            this.domain.excludedLocationGridData[this.updatingIndex] = selectedRows[0];
            if (this.domain.isAddingNewLocateCode && this.updatingIndex == this.domain.excludedLocationGridData.length - 1) {
                this.domain.isAddingNewLocateCode = false;
            }
        } else {
            selectedRows.forEach(row => {
                this.domain.excludedLocationGridData.push(row);
            });
        }
    }

    notificationTemplateGridClickOK(rows) {
        if (rows.length > 0) {
            this.domain.currentSelectedRecord.matlOverConsNotifTemplate = rows.description;
        }
    }

    openNotificationTemplateFindForm() {
        if (!this.isFieldReadOnly()) {
            this.notificationTemplateFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }
    }

    selectRow(index) {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([index]);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
    }

}
