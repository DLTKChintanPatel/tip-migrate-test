import { WritableSignal, Signal } from '@angular/core';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

/**
 * TODO: After all relation tab components are migrated to signals, remove union types and make everything signal-only:
 * - Remove `| number` → `WritableSignal<number>`
 * - Remove `| T` → `WritableSignal<T>`
 * - Remove `| boolean` → `WritableSignal<boolean>`
 * - Remove `| T[]` → `WritableSignal<T[]>`
 * - Remove `| GridHelper` → `WritableSignal<GridHelper>`
 * - Keep `| Signal<TipGridConfig<T>>` for computed (read-only)
 * This will eliminate the need for getValue()/setValue() helpers in GenericRelationTabUtils.
 */
export interface RelationTabInterface<T, D, S> {
    domain: D;
    relationService: S;
    userData: any;
    selectedRelationIndex: number | WritableSignal<number>;
    selectedRelation: T | WritableSignal<T>;
    selectedRelationOriginalData: T | WritableSignal<T>;
    relationIsScreenReadOnly: boolean | WritableSignal<boolean>;
    isCreatingNewRelation: boolean | WritableSignal<boolean>;
    disableDeleteButton: boolean | WritableSignal<boolean>;
    selectMultipleRelation?: boolean | WritableSignal<boolean>;
    gridData: T[] | WritableSignal<T[]>;
    gridHelper: GridHelper | WritableSignal<GridHelper>;
    gridConfig: TipGridConfig<T> | Signal<TipGridConfig<T>>;
    gridContainer: string;
    gridContainerGenericName: string;
}