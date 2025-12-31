import { WritableSignal } from "@angular/core";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { RelationTabDomainInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabDomain.interface';

/**
 * TODO: After all relation tab components are migrated to signals:
 * 1. Remove isSignal(), getValue(), and setValue() helper methods (no longer needed)
 * 2. Direct signal access will work everywhere: component.gridData() instead of getValue(component.gridData)
 * 3. Direct signal updates: component.gridData.set(value) instead of setValue(...)
 * 4. Update RelationTabInterface and RelationTabDomainInterface to remove union types
 * 5. All properties will be WritableSignal<T> or Signal<T> (for computed)
 */
export class GenericRelationTabUtils {

    /**
     * Type guard to check if a value is a WritableSignal
     */
    private static isSignal<T>(value: T | WritableSignal<T>): value is WritableSignal<T> {
        return value !== null &&
               value !== undefined &&
               typeof value === 'function' &&
               typeof (value as any).set === 'function';
    }

    /**
     * Get the actual value from either a plain value or a signal
     */
    private static getValue<T>(value: T | WritableSignal<T>): T {
        return this.isSignal(value) ? value() : value;
    }

    /**
     * Set a value to either a plain property or a signal
     */
    private static setValue<T>(target: T | WritableSignal<T>, value: T, component: any, propertyName: string): void {
        if (this.isSignal(target)) {
            target.set(value);
        } else {
            component[propertyName] = value;
        }
    }

    /**
    * @param  component  Realtion tab component, it contains the selectedRelationIndex, selectedRelation, relationIsScreenReadOnly, disableDeleteButton, userData, gridData, gridHelper, gridHelper
    * @param  columns  column list for the realtion tab grid
    * @param  domain  the domain of the module
    * @returns  gridConfig  default grid configuration for a realtion tab grid
    */
    static getDefaultRelationTabGridConfig<T, D, S>(component: RelationTabInterface<T, D, S>, columns: TipGridColumn[],
        domain: RelationTabDomainInterface) {
        let gridConfig = GridComponent.getGridDefaultConfig(component.gridContainer);
        gridConfig.columns = columns;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true
         };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            const gridData = this.getValue(component.gridData);
            if (gridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                const selectedRelationIndex = this.getValue(component.selectedRelationIndex);
                if (keys.length == 0 && (!selectedRelationIndex || selectedRelationIndex < 0)) {
                    e.component.selectRowsByIndexes([0]);
                    this.setValue(component.selectedRelationIndex, 0, component, 'selectedRelationIndex');
                    this.setValue(component.selectedRelation, gridData[0], component, 'selectedRelation');
                } else if (e.element.id !== 'approvalGroupNcTypeListGridContainer') {
                    e.component.selectRowsByIndexes([selectedRelationIndex]);
                }
            }
            e.component.endUpdate();
        };

        gridConfig.onSelectionChanged = (e) => {
            if (this.getValue(domain.relationDataEdited)) {
                const selectedRelationIndex = this.getValue(component.selectedRelationIndex);
                e.component.selectRowsByIndexes([selectedRelationIndex]);
            } else {
                const gridData = this.getValue(component.gridData);
                const newIndex = gridData.indexOf(e.selectedRowsData[0]);
                this.setValue(component.selectedRelationIndex, newIndex, component, 'selectedRelationIndex');
                this.setValue(component.selectedRelation, gridData[newIndex], component, 'selectedRelation');
            }
            const relationIsScreenReadOnly = this.getValue(component.relationIsScreenReadOnly);
            if (relationIsScreenReadOnly || ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != component.userData.businessUnit))) {
                this.setValue(component.disableDeleteButton, true, component, 'disableDeleteButton');
            } else {
                this.setValue(component.disableDeleteButton, false, component, 'disableDeleteButton');
            }
        };

        gridConfig.onEditingStart = (e) => {
            const gridData = this.getValue(component.gridData);
            const selectedRelationIndex = this.getValue(component.selectedRelationIndex);
            let index = gridData.indexOf(e.data);
            if (this.getValue(domain.relationDataEdited) && index != selectedRelationIndex) {
                e.cancel = true;
            }
        };

        const gridHelper = this.getValue(component.gridHelper);
        if (gridHelper) {
            gridConfig.stateStoring = gridHelper.initGridStateStoring();
            gridConfig.toolbar = gridHelper.getToolBarConfig(gridConfig.columns);
        }

        return gridConfig;
    }
}

