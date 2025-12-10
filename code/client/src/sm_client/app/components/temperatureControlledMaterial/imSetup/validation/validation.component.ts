import {AfterViewInit, Component, OnDestroy, OnInit, viewChild, signal, effect, ChangeDetectorRef, ChangeDetectionStrategy} from '@angular/core';
import { Router } from '@angular/router';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ImSetupDomain} from '../imSetup.domain';
import {ValueChangedEvent} from 'devextreme/ui/text_box';
import {ImSetupCommonController} from "../imSetupCommon.controller";
import { NotificationTemplateFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component";
import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import {LocationFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {ValidationService} from "./validation.service";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import {isNullOrEmptyZeroAsNotNull} from "src/sm_client/app/utils/objectUtils";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'imsetup-validation',
    templateUrl: './validation.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        GridComponent,
        FormsModule,
        LocationFindFormComponent,
        NotificationTemplateFindFormComponent,
        TipAttributeDirectivesModule
    ],
})
export class Validation extends ImSetupCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: ImSetupDomain;
    validationService: ValidationService;

    olnvOptions = ['O', 'L', 'N', 'V'];
    updatingIndex = signal<number>(-1);
    allSelectedLocation = signal<any[]>([]);
    gridContainer: string;
    genericName: string;
    gridConfig = signal<TipGridConfig<string> | null>(null);
    gridResults = signal<any[]>([]);
    gridDataSource: TipGridDataSource<string>;
    gridHelper: GridHelper;
    excludeLocationDataGrid: GridComponent;
    selectMultipleLocation = signal<boolean>(false);
    moduleType: string;

    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    notificationTemplateFindForm = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();

    notificationTemplateFindFormChild = viewChild<NotificationTemplateFindFormComponent>(NotificationTemplateFindFormComponent);
    locationFindFormChild = viewChild<LocationFindFormComponent>(LocationFindFormComponent);
    dataGrid = viewChild<GridComponent>(GridComponent);

    constructor(validationService: ValidationService, imSetupDomain: ImSetupDomain, tipSharedService: TipSharedService, protected router: Router, private cdr: ChangeDetectorRef) {
        super("validation", imSetupDomain, tipSharedService, router);

        this.domain = imSetupDomain;
        this.validationService = validationService;

        // Connect viewChild signals to LazyLoadedChildHelper
        effect(() => {
            const notificationComponent = this.notificationTemplateFindFormChild();
            if (notificationComponent) {
                this.notificationTemplateFindForm.componentSetter(notificationComponent);
            }
        });

        effect(() => {
            const locationComponent = this.locationFindFormChild();
            if (locationComponent) {
                this.locationFindForm.componentSetter(locationComponent);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.IM_SETUP_EXCLUDE_LOCATION_GRID_CONTAINER;
        this.genericName = GRID_CONTAINERS_GENERIC_NAMES.IM_SETUP_EXCLUDE_LOCATION_GENERIC_NAME;
        this.domain.currentSelectedRecord.stockRoomLocationValidate = this.domain.currentSelectedRecord.stockRoomLocationValidate || "O";
        this.moduleType = 'TCM';
        this.gridResults.set(this.domain.excludedLocationGridData);
        this.loadExcludedLoactionList();
        // Update signal to ensure correct read-only state
        this.updateIsFieldReadOnlySignal();
        // Force immediate change detection
        this.cdr.detectChanges();

        // Listen for domain state changes (e.g., when creating new record while already on this tab)
        this.subscribeToEventQueueService(this.domain, "IM_REVISION_HISTORY_RECORD_CHANGED", () => {
            this.updateIsFieldReadOnlySignal();
            this.gridResults.set(this.domain.excludedLocationGridData);
            this.cdr.detectChanges();
        });

        // Additional delayed check to handle async initialization timing issues
        setTimeout(() => {
            this.updateIsFieldReadOnlySignal();
            this.cdr.detectChanges();
        }, 0);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setupGrid();
    }

    setupGrid() {
        const gridComponent = this.dataGrid();
        if (!gridComponent) return;

        this.excludeLocationDataGrid = gridComponent;
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.genericName, gridComponent.getGridInstance());
        this.gridConfig.set(this.getGridConfig());
        this.cdr.markForCheck();
    }

    getGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.validationService.getExcludedLocationGridColumns(this.vari[0]);
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true
        };
        gridConfig.selection = {
            "mode": this.isFieldReadOnly() ? "none" : 'multiple'
        };
        gridConfig.groupPanel = {
            "visible": false
        };

        gridConfig.onSelectionChanged = (e) => {
            const gridComponent = this.dataGrid();
            if (!gridComponent) return;
            let dataGrid = gridComponent.getGridInstance();
            this.allSelectedLocation.set(dataGrid.getSelectedRowsData());
            this.cdr.markForCheck();
        };

        gridConfig.onCellClick = (e) => {
            if (this.isFieldReadOnly()) {
                e.component.columnOption("locateCode", "allowEditing", false);
            } else {
                e.component.columnOption("locateCode", "allowEditing", true);
            }
        };

        return gridConfig;
    }

    onLocationCodeValueChanged(e: ValueChangedEvent, index: number) {
        let value = e.component.option('value').toUpperCase();
        let locateCodes = this.domain.excludedLocationGridData ? this.domain.excludedLocationGridData.map(row => row.locateCode) : [];
        if (isNullOrEmptyZeroAsNotNull(value)) {
            this.showWarningMessage(this.vari[0].PLEASE_ENTER_LOCATION_CODE);
        } else if (locateCodes.includes(value)) {
            this.showWarningMessage(this.vari[0].DUPLICATE_LOCATION_CODE);
        } else {
            if (this.domain.isAddingNewLocateCode && index == this.domain.excludedLocationGridData.length - 1) {
                this.domain.isAddingNewLocateCode = false;
            }
        }
    }

    deleteLocationCode() {
        this.allSelectedLocation().forEach(row => {
            let index = this.domain.excludedLocationGridData.findIndex(item => item === row);
            if (this.domain.isAddingNewLocateCode && index == this.domain.excludedLocationGridData.length - 1) {
                this.domain.isAddingNewLocateCode = false;
            }
            this.domain.excludedLocationGridData.splice(index, 1);
        });

        if (this.domain.excludedLocationGridData.length > 0) {
            this.selectRow(0);
        }
        this.domain.recordEdited = true;
        this.updateIsFieldReadOnlySignal();
        this.gridResults.set([...this.domain.excludedLocationGridData]);
        this.cdr.markForCheck();
    }

    addLocationCode() {
        let newLocation = {
            "locateCode": null
        };
        this.domain.excludedLocationGridData.push(newLocation);
        this.domain.isAddingNewLocateCode = true;
        this.domain.recordEdited = true;
        this.updateIsFieldReadOnlySignal();
        this.gridResults.set([...this.domain.excludedLocationGridData]);
        this.selectRow(this.domain.excludedLocationGridData.length - 1);
        this.cdr.markForCheck();
    }

    insertMultipleLocationCode() {
        this.selectMultipleLocation.set(true);
        let findFormParams = {};
        this.openLocationFindForm(findFormParams, this.selectMultipleLocation());
    }

    insertSingleLocationCode(index) {
        this.selectRow(index);
        this.selectMultipleLocation.set(false);
        this.updatingIndex.set(index);
        let findFormParams = {};
        this.openLocationFindForm(findFormParams, this.selectMultipleLocation());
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
        } else if (this.selectMultipleLocation() == false) {
            this.domain.excludedLocationGridData[this.updatingIndex()] = selectedRows[0];
            if (this.domain.isAddingNewLocateCode && this.updatingIndex() == this.domain.excludedLocationGridData.length - 1) {
                this.domain.isAddingNewLocateCode = false;
            }
            this.domain.recordEdited = true;
            this.updateIsFieldReadOnlySignal();
            this.gridResults.set([...this.domain.excludedLocationGridData]);
        } else {
            selectedRows.forEach(row => {
                this.domain.excludedLocationGridData.push(row);
            });
            this.domain.recordEdited = true;
            this.updateIsFieldReadOnlySignal();
            this.gridResults.set([...this.domain.excludedLocationGridData]);
        }
        this.cdr.markForCheck();
    }

    notificationTemplateGridClickOK(rows) {
        if (rows) {
            this.domain.currentSelectedRecord.matlOverConsNotifTemplate = rows.description;
            this.domain.recordEdited = true;
            this.updateIsFieldReadOnlySignal();
            this.cdr.markForCheck();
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
        const gridComponent = this.dataGrid();
        if (!gridComponent) return;
        let dataGrid = gridComponent.getGridInstance();
        dataGrid.selectRowsByIndexes([index]);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
    }

    // Helper functions for signal-based updates
    updateFormProperty(property: string, value: any): void {
        this.domain.currentSelectedRecord[property] = value;
        this.domain.recordEdited = true;
        this.updateIsFieldReadOnlySignal();
        this.cdr.markForCheck();
    }

    onCheckboxChange(property: string, event: any): void {
        this.updateFormProperty(property, event);
    }

    onTextInputChange(property: string, event: any): void {
        this.updateFormProperty(property, event);
    }

    onSelectChange(property: string, event: any): void {
        this.updateFormProperty(property, event);
    }

}
